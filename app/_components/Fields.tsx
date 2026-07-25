"use client";

import { ChevronDown, TriangleAlert } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../_lib/Cn";

const INPUT_BASE =
	"peer w-full rounded-[10px] border-[1.5px] font-body text-sm text-ink-900 outline-none transition-[border-color,box-shadow] focus:border-primary focus:ring-[3px] focus:ring-primary-tint-2";

/** Extra top padding to leave room for the label once it floats inside the box. */
const INPUT_PADDING_FLOATING = "px-4 pt-[18px] pb-2";

/** Even padding — the label lives above the box, like DateField/SelectField. */
const INPUT_PADDING_TOP = "px-4 py-[11px]";

/* The floating label sits at its "resting" size by default and shrinks upward
	 under two independent conditions: the input is focused, or it is non-empty.
	 Both variants set identical values, so their order in the stylesheet never
	 matters. Inputs need `placeholder=" "` for `:placeholder-shown` to work. */
const LABEL_BASE =
	"pointer-events-none absolute left-4 top-[13px] text-sm transition-all";

const LABEL_FLOAT =
	"peer-focus:top-[7px] peer-focus:text-[10.5px] peer-focus:font-semibold peer-focus:tracking-[0.02em] peer-focus:text-primary-dark peer-[:not(:placeholder-shown)]:top-[7px] peer-[:not(:placeholder-shown)]:text-[10.5px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:tracking-[0.02em] peer-[:not(:placeholder-shown)]:text-primary-dark";

const LABEL_FLOAT_ERROR =
	"peer-focus:top-[7px] peer-focus:text-[10.5px] peer-focus:font-semibold peer-focus:tracking-[0.02em] peer-focus:text-danger peer-[:not(:placeholder-shown)]:top-[7px] peer-[:not(:placeholder-shown)]:text-[10.5px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:tracking-[0.02em] peer-[:not(:placeholder-shown)]:text-danger";

/**
 * `floating` puts the label inside the box and animates it up on focus/fill.
 * `top` puts it above the box, matching SelectField / DateField / Combobox — use
 * it when a text field shares a grid row with one of those, so the boxes line up.
 */
export type LabelPlacement = "floating" | "top";

export function RequiredMark() {
	return <span className="ml-0.5 text-danger">*</span>;
}

export function FieldError({ message }: { message?: string }) {
	if (!message) return null;
	return (
		<p className="mt-1.5 flex items-center gap-1 text-[11.5px] font-medium text-danger">
			<TriangleAlert className="size-[13px] shrink-0" />
			<span>{message}</span>
		</p>
	);
}

export function FieldHint({ children }: { children: ReactNode }) {
	return <p className="mt-1.5 text-[11.5px] text-ink-400">{children}</p>;
}

export function StaticLabel({
	htmlFor,
	children,
	required,
}: {
	htmlFor?: string;
	children: ReactNode;
	required?: boolean;
}) {
	return (
		<label
			htmlFor={htmlFor}
			className="mb-1.5 block text-[12.5px] font-semibold text-ink-700"
		>
			{children}
			{required ? <RequiredMark /> : null}
		</label>
	);
}

/* ------------------------------------------------------------------ */
/* Text input                                                          */
/* ------------------------------------------------------------------ */

type FloatingInputProps = {
	id: string;
	label: string;
	value: string;
	onValueChange: (value: string) => void;
	labelPlacement?: LabelPlacement;
	/** Only used when `labelPlacement` is `"top"`. */
	placeholder?: string;
	required?: boolean;
	error?: string;
	hint?: ReactNode;
	className?: string;
} & Omit<
	ComponentProps<"input">,
	"id" | "value" | "onChange" | "className" | "placeholder"
>;

export function FloatingInput({
	id,
	label,
	value,
	onValueChange,
	labelPlacement = "floating",
	placeholder,
	required,
	error,
	hint,
	className,
	...inputProps
}: FloatingInputProps) {
	const isTopLabel = labelPlacement === "top";

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		onValueChange(event.target.value);
	};

	const input = (
		<input
			{...inputProps}
			id={id}
			value={value}
			onChange={handleChange}
			// A non-empty placeholder would keep `:placeholder-shown` false and pin
			// the floating label up permanently, so only the top variant gets one.
			placeholder={isTopLabel ? placeholder : " "}
			aria-invalid={error ? true : undefined}
			className={cn(
				INPUT_BASE,
				isTopLabel ? INPUT_PADDING_TOP : INPUT_PADDING_FLOATING,
				error ? "border-danger bg-danger-tint" : "border-line bg-surface",
			)}
		/>
	);

	return (
		<div className={cn("min-w-0", className)}>
			{isTopLabel ? (
				<>
					<StaticLabel htmlFor={id} required={required}>
						{label}
					</StaticLabel>
					{input}
				</>
			) : (
				<div className="relative">
					{input}
					<label
						htmlFor={id}
						className={cn(
							LABEL_BASE,
							error ? "text-danger" : "text-ink-500",
							error ? LABEL_FLOAT_ERROR : LABEL_FLOAT,
						)}
					>
						{label}
						{required ? <RequiredMark /> : null}
					</label>
				</div>
			)}
			{hint ? <FieldHint>{hint}</FieldHint> : null}
			<FieldError message={error} />
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Textarea                                                            */
/* ------------------------------------------------------------------ */

type FloatingTextareaProps = {
	id: string;
	label: string;
	value: string;
	onValueChange: (value: string) => void;
	labelPlacement?: LabelPlacement;
	placeholder?: string;
	required?: boolean;
	rows?: number;
	error?: string;
	className?: string;
};

export function FloatingTextarea({
	id,
	label,
	value,
	onValueChange,
	labelPlacement = "floating",
	placeholder,
	required,
	rows = 2,
	error,
	className,
}: FloatingTextareaProps) {
	const isTopLabel = labelPlacement === "top";

	const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
		onValueChange(event.target.value);
	};

	const textarea = (
		<textarea
			id={id}
			rows={rows}
			value={value}
			onChange={handleChange}
			placeholder={isTopLabel ? placeholder : " "}
			aria-invalid={error ? true : undefined}
			className={cn(
				INPUT_BASE,
				"min-h-[84px] resize-y leading-normal",
				isTopLabel ? "px-4 py-[11px]" : "px-4 pt-5 pb-2",
				error ? "border-danger bg-danger-tint" : "border-line bg-surface",
			)}
		/>
	);

	return (
		<div className={cn("min-w-0", className)}>
			{isTopLabel ? (
				<>
					<StaticLabel htmlFor={id} required={required}>
						{label}
					</StaticLabel>
					{textarea}
				</>
			) : (
				<div className="relative">
					{textarea}
					<label
						htmlFor={id}
						className={cn(
							LABEL_BASE,
							error ? "text-danger" : "text-ink-500",
							error ? LABEL_FLOAT_ERROR : LABEL_FLOAT,
						)}
					>
						{label}
						{required ? <RequiredMark /> : null}
					</label>
				</div>
			)}
			<FieldError message={error} />
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Select                                                              */
/* ------------------------------------------------------------------ */

type SelectFieldProps = {
	id: string;
	label: string;
	value: string;
	options: readonly string[];
	placeholder: string;
	onValueChange: (value: string) => void;
	required?: boolean;
	error?: string;
	className?: string;
};

export function SelectField({
	id,
	label,
	value,
	options,
	placeholder,
	onValueChange,
	required,
	error,
	className,
}: SelectFieldProps) {
	const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
		onValueChange(event.target.value);
	};

	return (
		<div className={cn("min-w-0", className)}>
			<StaticLabel htmlFor={id} required={required}>
				{label}
			</StaticLabel>
			<div className="relative">
				<select
					id={id}
					value={value}
					onChange={handleChange}
					aria-invalid={error ? true : undefined}
					className={cn(
						INPUT_BASE,
						"cursor-pointer appearance-none py-[11px] pr-12 pl-4",
						error ? "border-danger bg-danger-tint" : "border-line bg-surface",
					)}
				>
					<option value="">{placeholder}</option>
					{options.map((option) => (
						<option key={option} value={option}>
							{option}
						</option>
					))}
				</select>
				<ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-ink-500" />
			</div>
			<FieldError message={error} />
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Date input                                                          */
/* ------------------------------------------------------------------ */

type DateFieldProps = {
	id: string;
	label: string;
	value: string;
	onValueChange: (value: string) => void;
	min?: string;
	max?: string;
	required?: boolean;
	error?: string;
	className?: string;
};

export function DateField({
	id,
	label,
	value,
	onValueChange,
	min,
	max,
	required,
	error,
	className,
}: DateFieldProps) {
	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		onValueChange(event.target.value);
	};

	return (
		<div className={cn("min-w-0", className)}>
			<StaticLabel htmlFor={id} required={required}>
				{label}
			</StaticLabel>
			<input
				id={id}
				type="date"
				value={value}
				min={min}
				max={max}
				onChange={handleChange}
				aria-invalid={error ? true : undefined}
				className={cn(
					INPUT_BASE,
					// Same padding as INPUT_PADDING_TOP so a date and a top-labelled
					// text input in the same grid row are exactly the same height.
					"cursor-pointer px-4 py-[11px]",
					error ? "border-danger bg-danger-tint" : "border-line bg-surface",
				)}
			/>
			<FieldError message={error} />
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Radio pills                                                         */
/* ------------------------------------------------------------------ */

type RadioPillsProps<T extends string> = {
	name: string;
	label: string;
	value: T | "";
	options: readonly T[];
	onValueChange: (value: T) => void;
	required?: boolean;
	error?: string;
	className?: string;
};

export function RadioPills<T extends string>({
	name,
	label,
	value,
	options,
	onValueChange,
	required,
	error,
	className,
}: RadioPillsProps<T>) {
	return (
		<div className={cn("min-w-0", className)}>
			<StaticLabel required={required}>{label}</StaticLabel>
			<div className="flex gap-2">
				{options.map((option) => {
					const optionId = `${name}-${option}`;
					const isSelected = value === option;

					const handleSelect = () => {
						onValueChange(option);
					};

					return (
						<div key={option} className="relative flex-1">
							<input
								type="radio"
								id={optionId}
								name={name}
								value={option}
								checked={isSelected}
								onChange={handleSelect}
								className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0"
							/>
							<label
								htmlFor={optionId}
								className={cn(
									"flex cursor-pointer items-center justify-center gap-2 rounded-[10px] border-[1.5px] px-4 py-[11px] text-[13.5px] font-semibold transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary",
									isSelected
										? "border-primary bg-primary-tint-1 text-primary-dark"
										: error
											? "border-danger text-ink-700"
											: "border-line text-ink-700",
								)}
							>
								<span
									className={cn(
										"inline-flex size-4 shrink-0 items-center justify-center rounded-full border-[1.5px]",
										isSelected ? "border-primary" : "border-line-strong",
									)}
								>
									<span
										className={cn(
											"size-2 rounded-full bg-primary transition-opacity",
											isSelected ? "opacity-100" : "opacity-0",
										)}
									/>
								</span>
								{option}
							</label>
						</div>
					);
				})}
			</div>
			<FieldError message={error} />
		</div>
	);
}
