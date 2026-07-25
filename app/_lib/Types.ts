export type Gender = "Male" | "Female";

export type TreatmentClass = "Standard" | "VIP" | "Executive";

/** Everything collected by the registration form and printed on the ID card. */
export type PatientRecord = {
	/** 480x480 JPEG data URL produced by the crop modal. */
	photo: string;
	fullName: string;
	placeOfBirth: string;
	/** ISO `yyyy-mm-dd`, straight from the date inputs. */
	dateOfBirth: string;
	gender: Gender | "";
	nik: string;
	phone: string;
	email: string;
	address: string;
	mrn: string;
	registrationDate: string;
	therapyProgram: string;
	treatmentClass: TreatmentClass | "";
	counselor: string;
	cardExpiry: string;
	emergencyContactName: string;
	emergencyContactPhone: string;
	relationship: string;
	notes: string;
};

/** Fields that can fail validation, mapped to the message to show. */
export type FieldErrors = Partial<Record<keyof PatientRecord, string>>;

export type SectionId =
	| "sec-photo"
	| "sec-personal"
	| "sec-medical"
	| "sec-additional";
