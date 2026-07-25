type ClassValue = string | false | null | undefined;

/** Joins conditional class names, dropping anything falsy. */
export function cn(...values: ClassValue[]): string {
	return values.filter(Boolean).join(" ");
}
