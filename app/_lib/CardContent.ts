import type { Gender, TreatmentClass } from "./Types";

/* -------------------------------------------------------------------------
   The printed card is Indonesian while the form is English, so the enum
   values the form stores get translated here at render time. Editing the form
   options in Constants.ts means adding the matching key below.
   ------------------------------------------------------------------------- */

export const GENDER_LABEL_ID: Record<Gender, string> = {
	Male: "Pria",
	Female: "Wanita",
};

export const TREATMENT_CLASS_LABEL_ID: Record<TreatmentClass, string> = {
	Standard: "Standar",
	VIP: "VIP",
	Executive: "Eksekutif",
};

export const THERAPY_PROGRAM_LABEL_ID: Record<string, string> = {
	"Inpatient Drug Rehabilitation": "Program Rehabilitasi Inap Adiksi Narkotika",
	"Outpatient Drug Rehabilitation":
		"Program Rehabilitasi Jalan Adiksi Narkotika",
	"Mental Health Therapy": "Program Terapi Kesehatan Mental",
	"Alcohol Rehabilitation": "Program Rehabilitasi Alkohol",
	"Counseling Program": "Program Konseling",
};

/* -------------------------------------------------------------------------
   Back of the card. Every string here is fixed clinic boilerplate — none of it
   comes from the registration form. Change the copy in this file only.
   ------------------------------------------------------------------------- */

export const CARD_HEADER = {
	titleLine1: "KARTU PASIEN",
	titleLine2: "ADIKSI NARKOTIKA",
	logoSrc: "/asset/ft-digital.png",
	logoAlt: "FT Digital Addiction Research & Rehab Center",
} as const;

export const CARD_FRONT_LABEL = {
	src: "/asset/card-front-label-1.png",
	alt: "Pemulihan adalah perjalanan, bukan tujuan akhir. Kami mendampingi setiap langkah Anda.",
} as const;

export type CardRuleIcon = "id" | "lock" | "phone" | "return";

export const CARD_RULES: { icon: CardRuleIcon; text: string }[] = [
	{
		icon: "id",
		text: "Kartu ini adalah milik pasien dan wajib dibawa setiap kali berkunjung.",
	},
	{
		icon: "lock",
		text: "Kartu ini bersifat rahasia dan tidak boleh diberikan kepada pihak lain.",
	},
	{
		icon: "phone",
		text: "Jika kartu hilang, segera laporkan ke petugas kami.",
	},
	{
		icon: "return",
		text: "Kartu ini harus dikembalikan setelah program terapi selesai.",
	},
];

export const CARD_NOTICES: string[] = [
	"Program terapi bersifat individual dan disesuaikan dengan asesmen.",
	"Pelanggaran aturan program dapat mempengaruhi keberlanjutan terapi.",
	"Patuhi jadwal terapi dan kegiatan yang telah ditetapkan.",
	"Kami berkomitmen menjaga privasi dan mendukung pemulihan Anda.",
];

export const CARD_CONTACT = {
	hotlineLabel: "Hotline 24 Jam",
	hotlineValue: "0811-1000-2424",
	website: "www.ftrehabcenter.id",
	email: "info@ftrehabcenter.id",
	organisation: "FT Digital Addiction Research & Rehab Center",
	address: "Jl. Sejahtera No.88, Sentul City, Bogor, Jawa Barat 16810",
} as const;

export const CARD_QR = {
	/** Encoded into the QR block on the back of the card. */
	value: "https://www.ftrehabcenter.id",
	captionLine1: "Scan untuk informasi",
	captionLine2: "program & layanan",
} as const;

export const CARD_TAGLINE = {
	primary: "Bersama, kita pulih. Bersama, kita kuat.",
	secondary: "“Recovery is Possible, Hope is Real.”",
} as const;

export const CARD_EMERGENCY = {
	title: "DALAM KEADAAN DARURAT",
	subtitle: "Segera hubungi tim kami atau fasilitas kesehatan terdekat.",
} as const;

export const CARD_SECTION_TITLES = {
	rules: "KETENTUAN",
	notices: "INFORMASI PENTING",
	contact: "KONTAK DARURAT",
} as const;

/** Front-of-card field labels, in display order. */
export const CARD_FIELD_LABELS = {
	fullName: "Nama Lengkap",
	birth: "Tempat, Tanggal Lahir",
	gender: "Jenis Kelamin",
	mrn: "No. Rekam Medis",
	registrationDate: "Tanggal Mendaftar",
	therapyProgram: "Program Terapi",
	treatmentClass: "Kelas Perawatan",
	counselor: "Konselor Utama",
	validUntilPrefix: "Berlaku Sampai dengan",
} as const;
