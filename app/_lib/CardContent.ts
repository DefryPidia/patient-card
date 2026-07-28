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
	title: "KARTU PASIEN ADIKSI NARKOTIKA",
	logoSrc: "/asset/card/back-top-left-logo.png",
	logoAlt: "FARE — Family Recovery House",
} as const;

/** Shield + quote block, bottom-right of the front face. */
export const CARD_FRONT_LABEL = {
	src: "/asset/card/front-bottom-right-logo.png",
	alt: "Pemulihan adalah perjalanan, bukan tujuan akhir.",
} as const;

/** Red + gold corner artwork, bottom-left of the front face. */
export const CARD_FRONT_DECOR = {
	src: "/asset/card/front-bottom-left-design.svg",
} as const;

/** Family illustration above the tagline on the back face. */
export const CARD_BACK_ILLUSTRATION = {
	src: "/asset/card/back-bottom-center-logo.png",
	alt: "",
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
	website: "www.farecenter.id",
	email: "info@farecenter.id",
	organisation: "FAMILY RECOVERY HOUSE",
	address: "Jl. Sejahtera No.88, Sentul City, Bogor, Jawa Barat 16810",
} as const;

export const CARD_TAGLINE = {
	primary: "Bersama keluarga, menuju pemulihan.",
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
