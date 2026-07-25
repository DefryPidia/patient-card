import type { PatientRecord, SectionId } from "./Types";

export const COUNSELORS = [
	"dr. Ayu Ningsih, Sp.KJ",
	"dr. Bimo Prasetyo, Sp.KJ",
	"Rina Kartika, M.Psi., Psikolog",
	"dr. Hendra Wijaya, Sp.KJ",
	"Siti Aminah, M.Psi., Psikolog",
	"dr. Yusuf Maulana",
	"Dewi Lestari, M.Psi., Psikolog",
	"dr. Fajar Nugroho, Sp.KJ",
	"Kartika Sari, M.Psi., Psikolog",
	"dr. Bagus Santoso, Sp.KJ",
] as const;

export const THERAPY_PROGRAMS = [
	"Inpatient Drug Rehabilitation",
	"Outpatient Drug Rehabilitation",
	"Mental Health Therapy",
	"Alcohol Rehabilitation",
	"Counseling Program",
] as const;

export const TREATMENT_CLASSES = ["Standard", "VIP", "Executive"] as const;

export const RELATIONSHIPS = [
	"Parent",
	"Spouse",
	"Child",
	"Sibling",
	"Relative",
	"Friend",
	"Other",
] as const;

export const SECTIONS: {
	id: SectionId;
	step: string;
	title: string;
	subtitle: string;
}[] = [
	{ id: "sec-photo", step: "1", title: "Photo", subtitle: "Patient photo" },
	{
		id: "sec-personal",
		step: "2",
		title: "Personal",
		subtitle: "Identity details",
	},
	{
		id: "sec-medical",
		step: "3",
		title: "Medical",
		subtitle: "Program & care team",
	},
	{
		id: "sec-additional",
		step: "4",
		title: "Additional",
		subtitle: "Emergency contact",
	},
];

export const SECTION_IDS = SECTIONS.map((section) => section.id);

/** Used to scroll to the first section that failed validation. */
export const SECTION_BY_FIELD: Partial<Record<keyof PatientRecord, SectionId>> =
	{
		photo: "sec-photo",
		fullName: "sec-personal",
		dateOfBirth: "sec-personal",
		gender: "sec-personal",
		email: "sec-personal",
		registrationDate: "sec-medical",
		therapyProgram: "sec-medical",
		treatmentClass: "sec-medical",
		counselor: "sec-medical",
		cardExpiry: "sec-medical",
	};

export const EMPTY_PATIENT_RECORD: PatientRecord = {
	photo: "",
	fullName: "",
	placeOfBirth: "",
	dateOfBirth: "",
	gender: "",
	nik: "",
	phone: "",
	email: "",
	address: "",
	mrn: "",
	registrationDate: "",
	therapyProgram: "",
	treatmentClass: "",
	counselor: "",
	cardExpiry: "",
	emergencyContactName: "",
	emergencyContactPhone: "",
	relationship: "",
	notes: "",
};

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export const ACCEPTED_PHOTO_TYPES = ["image/jpeg", "image/png"];
