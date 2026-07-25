import type { PatientRecord } from "./Types";

const STORAGE_KEY = "patient-card:record";

/**
 * The registration form hands the record to the result page through
 * sessionStorage. It survives a refresh (unlike React state or context) and has
 * room for the base64 photo (unlike a URL param). Swap these three functions for
 * API calls once there is a backend.
 */
export function savePatientRecord(record: PatientRecord): void {
	if (typeof window === "undefined") return;
	window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(record));
}

export function loadPatientRecord(): PatientRecord | null {
	if (typeof window === "undefined") return null;
	const raw = window.sessionStorage.getItem(STORAGE_KEY);
	if (!raw) return null;
	try {
		return JSON.parse(raw) as PatientRecord;
	} catch {
		return null;
	}
}

export function clearPatientRecord(): void {
	if (typeof window === "undefined") return;
	window.sessionStorage.removeItem(STORAGE_KEY);
}
