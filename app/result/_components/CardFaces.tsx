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
	RotateCcw,
} from "lucide-react";
import type { ReactNode } from "react";
import {
	CARD_BACK_ILLUSTRATION,
	CARD_CONTACT,
	CARD_EMERGENCY,
	CARD_FIELD_LABELS,
	CARD_FRONT_DECOR,
	CARD_FRONT_LABEL,
	CARD_HEADER,
	CARD_NOTICES,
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
	"flex flex-col overflow-hidden rounded-xl border border-line bg-[#FBF9F7]";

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
/* Shared header — FARE logo left, red title bar bleeding off the right */
/* ------------------------------------------------------------------ */

function CardHeader() {
	return (
		<div className="relative h-[96px] shrink-0 bg-[#FBF9F7]">
			{/* biome-ignore lint/performance/noImgElement: plain <img> so the print
			    clone never inherits next/image lazy-loading inside a hidden node */}
			<img
				src={CARD_HEADER.logoSrc}
				alt={CARD_HEADER.logoAlt}
				width={1188}
				height={1324}
				className="absolute top-1/2 left-4 h-[70px] w-auto -translate-y-1/2"
			/>
			<div className="absolute top-[19px] right-0 rounded-l-[20px] bg-fare-red py-2.5 pr-5 pl-6 text-white">
				<div className="text-[11px] leading-tight font-extrabold tracking-[0.02em] whitespace-nowrap">
					{CARD_HEADER.title}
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
				<div className="flex justify-center">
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

				{/* Measured: at 10px the longest label needs 105px and the longest
				    programme name 202px. 15 + 108 + 9 + 202 + 15 = 349 of the 354px
				    card, so both stay on one line as in the design. */}
				<dl className="mt-5 space-y-[9px] px-[15px] text-[10px] leading-tight text-ink-900">
					{rows.map((row) => (
						<div key={row.label} className="flex">
							<dt className="w-[108px] shrink-0">{row.label}</dt>
							<dd className="flex flex-1 gap-1.5">
								<span aria-hidden="true">:</span>
								<span className="flex-1 font-medium">{row.value}</span>
							</dd>
						</div>
					))}
				</dl>

				<p className="mt-4 px-[15px] text-[11px] font-bold text-fare-red">
					{CARD_FIELD_LABELS.validUntilPrefix}{" "}
					{formatCardDate(record.cardExpiry)}
				</p>

				{/* biome-ignore lint/performance/noImgElement: static asset, see CardHeader */}
				<img
					src={CARD_FRONT_DECOR.src}
					alt=""
					width={137}
					height={166}
					className="absolute bottom-0 left-0 w-[104px]"
				/>

				{/* biome-ignore lint/performance/noImgElement: static asset, see CardHeader */}
				<img
					src={CARD_FRONT_LABEL.src}
					alt={CARD_FRONT_LABEL.alt}
					width={290}
					height={322}
					className="absolute right-4 bottom-4 w-[88px]"
				/>
			</div>
		</div>
	);
}

export function IdCardBack({ className }: CardFaceProps) {
	return (
		<div className={cn(CARD_SURFACE_CLASSES, className)}>
			<CardHeader />

			<div className="flex flex-1 flex-col px-4 pt-11 pb-3">
				<div className="grid grid-cols-2 gap-3">
					<section>
						<BackHeading>{CARD_SECTION_TITLES.rules}</BackHeading>
						<ul className="mt-2 space-y-2">
							{CARD_RULES.map((rule) => {
								const RuleIcon = RULE_ICONS[rule.icon];
								return (
									<li key={rule.text} className="flex gap-1.5">
										<span className="mt-px flex size-[17px] shrink-0 items-center justify-center rounded-full bg-fare-red text-white">
											<RuleIcon className="size-2.5" strokeWidth={2.4} />
										</span>
										<span className="text-[7px] leading-[1.45] text-ink-900">
											{rule.text}
										</span>
									</li>
								);
							})}
						</ul>
					</section>

					<section>
						<BackHeading>{CARD_SECTION_TITLES.notices}</BackHeading>
						<ul className="mt-2 space-y-2 rounded-lg border border-fare-gold bg-[#FBF9F7] p-2">
							{CARD_NOTICES.map((notice) => (
								<li key={notice} className="flex gap-1.5">
									<span className="mt-px flex size-3.5 shrink-0 items-center justify-center rounded-full bg-fare-gold text-white">
										<Check className="size-2" strokeWidth={3.5} />
									</span>
									<span className="text-[7px] leading-[1.45] text-ink-900">
										{notice}
									</span>
								</li>
							))}
						</ul>
					</section>
				</div>

				<BackHeading className="mt-5">
					{CARD_SECTION_TITLES.contact}
				</BackHeading>

				<div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2.5">
					<ContactItem icon={<Phone className="size-3.5" />}>
						<span className="font-bold">{CARD_CONTACT.hotlineLabel}</span>
						<br />
						<span className="font-bold">{CARD_CONTACT.hotlineValue}</span>
					</ContactItem>
					<ContactItem icon={<Globe className="size-3.5" />}>
						{CARD_CONTACT.website}
					</ContactItem>
					<ContactItem icon={<Building2 className="size-3.5" />}>
						<span className="font-bold text-fare-red">
							{CARD_CONTACT.organisation}
						</span>
						<br />
						{CARD_CONTACT.address}
					</ContactItem>
					<ContactItem icon={<Mail className="size-3.5" />}>
						{CARD_CONTACT.email}
					</ContactItem>
				</div>

				<div className="mt-auto flex flex-col items-center">
					{/* biome-ignore lint/performance/noImgElement: static asset, see CardHeader */}
					<img
						src={CARD_BACK_ILLUSTRATION.src}
						alt={CARD_BACK_ILLUSTRATION.alt}
						width={176}
						height={142}
						className="w-[62px]"
					/>
					<p className="mt-2 text-[9px] font-extrabold text-fare-red">
						{CARD_TAGLINE.primary}
					</p>
					<p className="mt-0.5 text-[9px] font-semibold text-fare-gold italic">
						{CARD_TAGLINE.secondary}
					</p>
				</div>
			</div>

			<div className="h-[6px] shrink-0 bg-fare-gold" />

			<div className="flex shrink-0 items-center gap-2.5 bg-fare-red px-4 py-3 text-white">
				<CircleAlert className="size-6 shrink-0" strokeWidth={2} />
				<div>
					<div className="text-[10.5px] font-extrabold tracking-[0.03em] text-fare-gold-light">
						{CARD_EMERGENCY.title}
					</div>
					<div className="text-[8px] leading-tight">
						{CARD_EMERGENCY.subtitle}
					</div>
				</div>
			</div>
		</div>
	);
}

function BackHeading({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<h3
			className={cn(
				"border-b-2 border-fare-gold pb-0.5 text-[9px] font-extrabold tracking-[0.06em] text-fare-red",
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
			<span className="mt-px shrink-0 text-fare-red">{icon}</span>
			<p className="text-[7px] leading-[1.45] text-ink-900">{children}</p>
		</div>
	);
}
