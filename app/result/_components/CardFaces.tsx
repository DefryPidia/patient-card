import {
	Building2,
	Check,
	CircleAlert,
	Globe,
	IdCard,
	Lock,
	Mail,
	Phone,
	PhoneCall,
	QrCode,
	RotateCcw,
} from "lucide-react";
import type { ReactNode } from "react";
import {
	CARD_CONTACT,
	CARD_EMERGENCY,
	CARD_FIELD_LABELS,
	CARD_FRONT_LABEL,
	CARD_HEADER,
	CARD_NOTICES,
	CARD_QR,
	CARD_RULES,
	CARD_SECTION_TITLES,
	CARD_TAGLINE,
	type CardRuleIcon,
	GENDER_LABEL_ID,
	THERAPY_PROGRAM_LABEL_ID,
	TREATMENT_CLASS_LABEL_ID,
} from "../../_lib/CardContent";
import { cn } from "../../_lib/Cn";
import { formatCardDate, formatPlaceAndDateOfBirth } from "../../_lib/Format";
import type { PatientRecord } from "../../_lib/Types";

/** Physical card size, shared by the on-screen flip card and the print sheet. */
export const CARD_SIZE_CLASSES = "h-[601px] w-[354px] shrink-0";

const CARD_SURFACE_CLASSES =
	"flex flex-col overflow-hidden rounded-xl border border-line bg-white";

const RULE_ICONS: Record<CardRuleIcon, typeof IdCard> = {
	id: IdCard,
	lock: Lock,
	phone: PhoneCall,
	return: RotateCcw,
};

type CardFaceProps = {
	record: PatientRecord;
	className?: string;
};

/* ------------------------------------------------------------------ */
/* Shared header                                                       */
/* ------------------------------------------------------------------ */

function CardHeader() {
	return (
		<div className="relative h-[86px] shrink-0 bg-white">
			{/* biome-ignore lint/performance/noImgElement: plain <img> so the print
			    clone never inherits next/image lazy-loading inside a hidden node */}
			<img
				src={CARD_HEADER.logoSrc}
				alt={CARD_HEADER.logoAlt}
				width={328}
				height={98}
				className="absolute top-1/2 left-4 h-[46px] w-auto -translate-y-1/2"
			/>
			<div className="absolute top-1/2 right-0 -translate-y-1/2 rounded-l-full bg-brand-navy py-2.5 pr-6 pl-8 text-center text-white">
				<div className="text-[11px] leading-tight font-extrabold tracking-[0.08em]">
					{CARD_HEADER.titleLine1}
				</div>
				<div className="text-[10px] leading-tight font-bold tracking-[0.05em]">
					{CARD_HEADER.titleLine2}
				</div>
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Front                                                               */
/* ------------------------------------------------------------------ */

export function IdCardFront({ record, className }: CardFaceProps) {
	const rows: { label: string; value: string }[] = [
		{ label: CARD_FIELD_LABELS.fullName, value: record.fullName || "—" },
		{
			label: CARD_FIELD_LABELS.birth,
			value: formatPlaceAndDateOfBirth(record.placeOfBirth, record.dateOfBirth),
		},
		{
			label: CARD_FIELD_LABELS.gender,
			value: record.gender ? GENDER_LABEL_ID[record.gender] : "—",
		},
		{ label: CARD_FIELD_LABELS.mrn, value: record.mrn || "—" },
		{
			label: CARD_FIELD_LABELS.registrationDate,
			value: formatCardDate(record.registrationDate),
		},
		{
			label: CARD_FIELD_LABELS.therapyProgram,
			value:
				THERAPY_PROGRAM_LABEL_ID[record.therapyProgram] ??
				record.therapyProgram ??
				"—",
		},
		{
			label: CARD_FIELD_LABELS.treatmentClass,
			value: record.treatmentClass
				? TREATMENT_CLASS_LABEL_ID[record.treatmentClass]
				: "—",
		},
		{ label: CARD_FIELD_LABELS.counselor, value: record.counselor || "—" },
	];

	return (
		<div className={cn(CARD_SURFACE_CLASSES, className)}>
			<CardHeader />

			<div className="relative flex flex-1 flex-col overflow-hidden">
				<div className="mt-1 flex justify-center">
					<div className="size-[156px] overflow-hidden rounded-xl border border-line-strong bg-canvas">
						{record.photo ? (
							// biome-ignore lint/performance/noImgElement: in-memory data URL
							<img
								src={record.photo}
								alt=""
								className="size-full object-cover"
							/>
						) : null}
					</div>
				</div>

				<dl className="mt-4 space-y-[7px] px-5 text-[10.5px] leading-tight text-ink-900">
					{rows.map((row) => (
						<div key={row.label} className="flex">
							<dt className="w-[122px] shrink-0">{row.label}</dt>
							<dd className="flex flex-1 gap-1.5">
								<span aria-hidden="true">:</span>
								<span className="flex-1 font-medium">{row.value}</span>
							</dd>
						</div>
					))}
				</dl>

				<p className="mt-3.5 px-5 text-[11px] font-bold text-brand-navy">
					{CARD_FIELD_LABELS.validUntilPrefix}{" "}
					{formatCardDate(record.cardExpiry)}
				</p>

				<CornerSwoosh />

				{/* biome-ignore lint/performance/noImgElement: static asset, see CardHeader */}
				<img
					src={CARD_FRONT_LABEL.src}
					alt={CARD_FRONT_LABEL.alt}
					width={258}
					height={292}
					className="absolute right-3.5 bottom-2 w-[104px]"
				/>
			</div>
		</div>
	);
}

/** Decorative arcs sweeping out of the bottom-left corner of the front face. */
function CornerSwoosh() {
	return (
		// The viewBox matches the face's own pixel box, so strokes stay circular
		// and the arcs land exactly where the design puts them.
		<svg
			viewBox="0 0 354 515"
			aria-hidden="true"
			className="pointer-events-none absolute inset-0 size-full"
		>
			<title>Dekorasi</title>
			<path
				d="M-6 372 C 18 470 96 515 232 515"
				fill="none"
				stroke="var(--color-brand-navy)"
				strokeWidth="9"
			/>
			<path
				d="M-6 344 C 8 452 84 500 232 500"
				fill="none"
				stroke="var(--color-brand-teal)"
				strokeWidth="9"
			/>
		</svg>
	);
}

/* ------------------------------------------------------------------ */
/* Back — entirely static clinic boilerplate, no form data             */
/* ------------------------------------------------------------------ */

export function IdCardBack({ className }: CardFaceProps) {
	return (
		<div className={cn(CARD_SURFACE_CLASSES, className)}>
			<CardHeader />

			<div className="flex flex-1 flex-col px-4 pt-2 pb-3">
				<div className="grid grid-cols-2 gap-3">
					<section>
						<BackHeading tone="teal">{CARD_SECTION_TITLES.rules}</BackHeading>
						<ul className="mt-1.5 space-y-[7px]">
							{CARD_RULES.map((rule) => {
								const RuleIcon = RULE_ICONS[rule.icon];
								return (
									<li key={rule.text} className="flex gap-1.5">
										<span className="mt-px flex size-4 shrink-0 items-center justify-center rounded-full bg-brand-teal-dark text-white">
											<RuleIcon className="size-2.5" strokeWidth={2.4} />
										</span>
										<span className="text-[6.5px] leading-[1.45] text-ink-700">
											{rule.text}
										</span>
									</li>
								);
							})}
						</ul>
					</section>

					<section>
						<BackHeading tone="navy">{CARD_SECTION_TITLES.notices}</BackHeading>
						<ul className="mt-1.5 space-y-[7px] rounded-md border border-brand-teal/25 bg-brand-teal-tint/60 p-2">
							{CARD_NOTICES.map((notice) => (
								<li key={notice} className="flex gap-1.5">
									<span className="mt-px flex size-3 shrink-0 items-center justify-center rounded-full bg-brand-teal text-white">
										<Check className="size-2" strokeWidth={3.5} />
									</span>
									<span className="text-[6.5px] leading-[1.45] text-ink-700">
										{notice}
									</span>
								</li>
							))}
						</ul>
					</section>
				</div>

				<BackHeading tone="navy" className="mt-4">
					{CARD_SECTION_TITLES.contact}
				</BackHeading>

				<div className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-2">
					<ContactItem icon={<Phone className="size-2.5" />}>
						<span className="font-semibold">{CARD_CONTACT.hotlineLabel}</span>
						<br />
						{CARD_CONTACT.hotlineValue}
					</ContactItem>
					<ContactItem icon={<Globe className="size-2.5" />}>
						{CARD_CONTACT.website}
					</ContactItem>
					<ContactItem icon={<Building2 className="size-2.5" />}>
						<span className="font-semibold">{CARD_CONTACT.organisation}</span>
						<br />
						{CARD_CONTACT.address}
					</ContactItem>
					<ContactItem icon={<Mail className="size-2.5" />}>
						{CARD_CONTACT.email}
					</ContactItem>
				</div>

				<div className="mt-3 flex flex-col items-center">
					<QrBlock />
					<p className="mt-1 text-center text-[7px] leading-[1.5] text-ink-700">
						{CARD_QR.captionLine1}
						<br />
						{CARD_QR.captionLine2}
					</p>
				</div>

				<div className="mt-auto text-center">
					<p className="text-[9px] font-extrabold text-brand-navy">
						{CARD_TAGLINE.primary}
					</p>
					<p className="mt-0.5 text-[9px] font-semibold text-brand-teal-dark">
						{CARD_TAGLINE.secondary}
					</p>
				</div>
			</div>

			<div className="flex shrink-0 items-center gap-2.5 bg-brand-teal px-4 py-3 text-white">
				<CircleAlert className="size-6 shrink-0" strokeWidth={2} />
				<div>
					<div className="text-[10.5px] font-extrabold tracking-[0.03em]">
						{CARD_EMERGENCY.title}
					</div>
					<div className="text-[8px] leading-tight opacity-95">
						{CARD_EMERGENCY.subtitle}
					</div>
				</div>
			</div>
		</div>
	);
}

function BackHeading({
	children,
	tone,
	className,
}: {
	children: ReactNode;
	tone: "teal" | "navy";
	className?: string;
}) {
	return (
		<h3
			className={cn(
				"text-[8.5px] font-extrabold tracking-[0.06em]",
				tone === "teal" ? "text-brand-teal-dark" : "text-brand-navy",
				className,
			)}
		>
			{children}
		</h3>
	);
}

function ContactItem({
	icon,
	children,
}: {
	icon: ReactNode;
	children: ReactNode;
}) {
	return (
		<div className="flex gap-1.5">
			<span className="mt-px flex size-4 shrink-0 items-center justify-center rounded-full bg-brand-teal-dark text-white">
				{icon}
			</span>
			<p className="text-[6.5px] leading-[1.45] text-ink-700">{children}</p>
		</div>
	);
}

/**
 * Renders `CARD_QR.imageSrc` when one is supplied, otherwise a placeholder.
 * No QR encoder is installed — drop a PNG in public/asset and point
 * CARD_QR.imageSrc at it, or add a QR package and swap this out.
 */
function QrBlock() {
	const imageSrc = (CARD_QR as { imageSrc?: string }).imageSrc;

	if (imageSrc) {
		return (
			// biome-ignore lint/performance/noImgElement: static asset, see CardHeader
			<img
				src={imageSrc}
				alt={CARD_QR.value}
				className="size-[78px] rounded-md border border-line"
			/>
		);
	}

	return (
		<div className="flex size-[78px] flex-col items-center justify-center gap-0.5 rounded-md border border-dashed border-line-strong bg-surface-alt text-ink-400">
			<QrCode className="size-8" strokeWidth={1.5} />
			<span className="text-[5.5px] tracking-wide uppercase">QR pending</span>
		</div>
	);
}
