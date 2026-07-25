const MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec",
];

/** Local `yyyy-mm-dd` — `toISOString()` would shift the day in most timezones. */
export function getTodayIso(): string {
	const now = new Date();
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${now.getFullYear()}-${month}-${day}`;
}

/** `2026-07-25` -> `25 Jul 2026`. Parsed by hand to stay timezone-agnostic. */
export function formatDisplayDate(isoDate: string): string {
	if (!isoDate) return "—";
	const [year, month, day] = isoDate.split("-").map(Number);
	if (!year || !month || !day) return isoDate;
	return `${day} ${MONTHS[month - 1]} ${year}`;
}

const MONTHS_ID = [
	"Januari",
	"Februari",
	"Maret",
	"April",
	"Mei",
	"Juni",
	"Juli",
	"Agustus",
	"September",
	"Oktober",
	"November",
	"Desember",
];

/** `1982-06-19` -> `19 Juni 1982`. The printed card is Indonesian-language. */
export function formatCardDate(isoDate: string): string {
	if (!isoDate) return "—";
	const [year, month, day] = isoDate.split("-").map(Number);
	if (!year || !month || !day) return isoDate;
	return `${day} ${MONTHS_ID[month - 1]} ${year}`;
}

/** `Jakarta` + `1982-06-19` -> `Jakarta, 19 Juni 1982`, degrading gracefully. */
export function formatPlaceAndDateOfBirth(
	placeOfBirth: string,
	isoDate: string,
): string {
	const place = placeOfBirth.trim();
	const date = isoDate ? formatCardDate(isoDate) : "";
	if (place && date) return `${place}, ${date}`;
	return place || date || "—";
}

/** Placeholder medical record number — a real app would get this from the API. */
export function generateMrn(): string {
	const now = new Date();
	const year = String(now.getFullYear()).slice(-2);
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const sequence = String(Math.floor(Math.random() * 999999) + 1).padStart(
		6,
		"0",
	);
	return `RM.${year}.${month}.${sequence}`;
}

export function sanitizeNik(value: string): string {
	return value.replace(/[^0-9]/g, "").slice(0, 16);
}

export function sanitizePhone(value: string): string {
	return value.replace(/[^0-9+\-\s]/g, "");
}

export function isValidEmail(value: string): boolean {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
