"use client";

import { Check, User } from "lucide-react";

import { cn } from "../../_lib/Cn";
import { SECTIONS } from "../../_lib/Constants";
import type { PatientRecord, SectionId } from "../../_lib/Types";

type SectionRailProps = {
	record: PatientRecord;
	activeSection: SectionId;
	completedSections: SectionId[];
	onNavigate: (sectionId: SectionId) => void;
};

/** Step navigation plus the live mini ID preview. */
export function SectionRail({
	record,
	activeSection,
	completedSections,
	onNavigate,
}: SectionRailProps) {
	return (
		<aside className="flex w-19 shrink-0 flex-col items-center gap-6 overflow-y-auto border-r border-line bg-surface px-4 py-6 min-[900px]:w-58 min-[900px]:items-stretch print:hidden">
			<nav aria-label="Form sections" className="flex flex-col gap-0.5">
				{SECTIONS.map((section) => {
					const isActive = section.id === activeSection;
					const isComplete = completedSections.includes(section.id);

					const handleClick = () => {
						onNavigate(section.id);
					};

					return (
						<button
							key={section.id}
							type="button"
							onClick={handleClick}
							className={cn(
								"flex w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] px-2.5 py-2.5 text-left text-[13.5px] font-semibold transition-colors min-[900px]:justify-start",
								isActive
									? "bg-primary-tint-1 text-primary-dark"
									: "text-ink-500 hover:bg-primary-tint-1 hover:text-primary-dark",
							)}
						>
							<span
								className={cn(
									"flex size-6.5 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
									isComplete
										? "border-success bg-success text-white"
										: isActive
											? "border-primary bg-primary text-white"
											: "border-line-strong bg-canvas text-ink-400",
								)}
							>
								{isComplete ? <Check className="size-3.5" /> : section.step}
							</span>
							<span className="hidden min-[900px]:block">
								{section.title}
								<small
									className={cn(
										"mt-px block text-[10.5px] font-medium",
										isActive ? "text-primary-dark/75" : "text-ink-400",
									)}
								>
									{section.subtitle}
								</small>
							</span>
						</button>
					);
				})}
			</nav>

			{/* Hidden while the rail is collapsed to a 76px icon strip (<900px) —
			    the mini card has no room there. Visible at every width above that. */}
			<div className="hidden border-t border-line pt-6 min-[900px]:block">
				<div className="mb-2 text-[11px] font-bold tracking-wider text-ink-400 uppercase">
					Live ID Preview
				</div>
				<div className="rounded-xl bg-linear-155 from-primary to-primary-darker p-3 text-white shadow-soft">
					<div className="flex items-center gap-2.5">
						<div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/35 bg-white/20">
							{record.photo ? (
								// biome-ignore lint/performance/noImgElement: in-memory data URL
								<img
									src={record.photo}
									alt=""
									className="size-full object-cover"
								/>
							) : (
								<User className="size-[18px] text-white/70" />
							)}
						</div>
						<div className="min-w-0">
							<div className="truncate font-display text-[12.5px] font-bold">
								{record.fullName || "Patient name"}
							</div>
							<div className="mt-px font-mono text-[10px] opacity-85">
								{record.mrn || "RM.--.--.------"}
							</div>
						</div>
					</div>
					<span className="mt-2.5 inline-block rounded-full border border-white/30 bg-white/15 px-2 py-[3px] text-[10px] font-bold tracking-wide">
						{record.therapyProgram || "No program selected"}
					</span>
				</div>
			</div>
		</aside>
	);
}
