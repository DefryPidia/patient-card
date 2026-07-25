import { isValidEmail } from "./Format";
import type { FieldErrors, PatientRecord } from "./Types";

/**
 * Insertion order matters — the form scrolls to the section of the first key in
 * the returned object, so rules are declared top-to-bottom as they appear.
 */
export function validatePatientRecord(record: PatientRecord): FieldErrors {
	const errors: FieldErrors = {};

	if (!record.photo) {
		errors.photo = "Patient photo is required.";
	}
	if (!record.fullName.trim()) {
		errors.fullName = "Full name is required.";
	}
	if (!record.dateOfBirth) {
		errors.dateOfBirth = "Date of birth is required.";
	}
	if (!record.gender) {
		errors.gender = "Please select a gender.";
	}
	if (record.email.trim() && !isValidEmail(record.email.trim())) {
		errors.email = "Enter a valid email address.";
	}
	if (!record.registrationDate) {
		errors.registrationDate = "Registration date is required.";
	}
	if (!record.therapyProgram) {
		errors.therapyProgram = "Please select a therapy program.";
	}
	if (!record.treatmentClass) {
		errors.treatmentClass = "Please select a treatment class.";
	}
	if (!record.counselor) {
		errors.counselor = "Please select a primary counselor.";
	}
	if (!record.cardExpiry) {
		errors.cardExpiry = "Card expiration date is required.";
	}

	return errors;
}
