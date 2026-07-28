import type { PatientRecord, SubmitResult } from "./Types";

const ENDPOINT = "/api/submit-to-spreadsheet";

/**
 * Sends the record to our own API route, which attaches the shared secret and
 * forwards it to Google Apps Script. The secret deliberately never reaches the
 * browser, so nothing here knows about it.
 */
export async function submitPatientRecord(
	record: PatientRecord,
): Promise<SubmitResult> {
	let response: Response;
	try {
		response = await fetch(ENDPOINT, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(record),
		});
	} catch {
		return {
			ok: false,
			error: "Could not reach the server. Check your connection and try again.",
		};
	}

	try {
		return (await response.json()) as SubmitResult;
	} catch {
		return {
			ok: false,
			error: `Unexpected server response (HTTP ${response.status}).`,
		};
	}
}
