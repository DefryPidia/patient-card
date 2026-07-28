import { NextResponse } from "next/server";
import type { PatientRecord, SubmitResult } from "../../_lib/Types";
import { validatePatientRecord } from "../../_lib/Validation";

/** Drive uploads make the Apps Script slow; well past a normal API budget. */
const UPSTREAM_TIMEOUT_MS = 30_000;

/**
 * Fields forwarded to Apps Script, in the same order `appendRow` writes them
 * (the script reads them by name, so this order is documentation, not contract).
 * `photo` is sent too — the script uploads it to Drive and writes the URL into
 * the first column.
 */
const FORWARDED_FIELDS: (keyof PatientRecord)[] = [
	"photo",
	"fullName",
	"placeOfBirth",
	"dateOfBirth",
	"gender",
	"nik",
	"phone",
	"email",
	"address",
	"mrn",
	"registrationDate",
	"therapyProgram",
	"treatmentClass",
	"counselor",
	"cardExpiry",
	"emergencyContactName",
	"emergencyContactPhone",
	"relationship",
	"notes",
];

/** Shape Apps Script replies with — always HTTP 200, success or not. */
type AppsScriptResponse = {
	ok?: boolean;
	photoUrl?: string;
	imageError?: string | null;
	error?: string;
};

function fail(error: string, status: number) {
	return NextResponse.json<SubmitResult>({ ok: false, error }, { status });
}

/**
 * Server-side proxy to the Google Apps Script web app.
 *
 * The browser never sees SPREADSHEET_KEY — the client POSTs the plain record and
 * this route attaches the shared secret. Putting the key in a NEXT_PUBLIC_ var
 * instead would ship it to every visitor and let anyone write to the sheet.
 */
export async function POST(request: Request) {
	const scriptUrl = process.env.SPREADSHEET_URL;
	const scriptKey = process.env.SPREADSHEET_KEY;

	if (!scriptUrl || !scriptKey) {
		return fail(
			"Server is missing SPREADSHEET_URL or SPREADSHEET_KEY. Add them to .env.",
			500,
		);
	}

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return fail("Request body was not valid JSON.", 400);
	}

	// Coerce every field to a string so a malformed body can never crash
	// validation, and so no unexpected keys are forwarded upstream.
	const source = (body ?? {}) as Partial<Record<keyof PatientRecord, unknown>>;
	const draft: Record<string, string> = {};
	for (const field of FORWARDED_FIELDS) {
		const value = source[field];
		draft[field] = value == null ? "" : String(value);
	}
	// Safe: every key was just written as a string, and the enum-ish fields
	// (gender, treatmentClass) are checked by validatePatientRecord below.
	const record = draft as unknown as PatientRecord;

	const validationErrors = validatePatientRecord(record);
	const firstError = Object.values(validationErrors)[0];
	if (firstError) {
		return fail(firstError, 400);
	}

	let upstream: Response;
	try {
		upstream = await fetch(scriptUrl, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			// Apps Script answers doPost with a 302 to script.googleusercontent.com;
			// following it is what actually returns the JSON.
			redirect: "follow",
			cache: "no-store",
			signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
			body: JSON.stringify({ secret: scriptKey, ...record }),
		});
	} catch (cause) {
		const timedOut = cause instanceof Error && cause.name === "TimeoutError";
		return fail(
			timedOut
				? "Google Apps Script did not respond in time. The record may not have been saved."
				: "Could not reach Google Apps Script.",
			504,
		);
	}

	const raw = await upstream.text();

	let payload: AppsScriptResponse;
	try {
		payload = JSON.parse(raw) as AppsScriptResponse;
	} catch {
		// Usually means the deployment is not "Anyone" access and Google served a
		// sign-in page instead of the script's JSON.
		return fail(
			`Google Apps Script returned a non-JSON response (HTTP ${upstream.status}). Check that the deployment allows access to "Anyone".`,
			502,
		);
	}

	if (payload.error) {
		return fail(`Google Apps Script: ${payload.error}`, 502);
	}

	// `ok: true` with a populated `imageError` means the row was written but the
	// Drive upload failed — a partial success the caller needs to know about.
	return NextResponse.json<SubmitResult>({
		ok: true,
		photoUrl: payload.photoUrl,
		imageError: payload.imageError ?? undefined,
	});
}
