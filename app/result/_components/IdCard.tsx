"use client";

import { cn } from "../../_lib/Cn";
import type { PatientRecord } from "../../_lib/Types";
import { CARD_SIZE_CLASSES, IdCardBack, IdCardFront } from "./CardFaces";

type IdCardProps = {
	record: PatientRecord;
	isFlipped: boolean;
};

/**
 * Two absolutely-stacked faces inside a `transform-3d` wrapper. The back face is
 * permanently rotated 180°, and `backface-hidden` culls whichever face is
 * pointing away from the viewer — so rotating the wrapper swaps which one shows.
 *
 * Screen only. 3D transforms and `backface-visibility` do not print reliably, so
 * printing goes through PrintableCard, which lays both faces out flat.
 */
export function IdCard({ record, isFlipped }: IdCardProps) {
	return (
		<div className={cn(CARD_SIZE_CLASSES, "perspective-[1400px]")}>
			<div
				className={cn(
					"relative size-full transform-3d transition-transform duration-600 ease-[cubic-bezier(.4,.2,.2,1)] motion-reduce:transition-none",
					isFlipped && "rotate-y-180",
				)}
			>
				<IdCardFront
					record={record}
					className="absolute inset-0 shadow-modal backface-hidden"
				/>
				<IdCardBack
					record={record}
					className="absolute inset-0 shadow-modal backface-hidden rotate-y-180"
				/>
			</div>
		</div>
	);
}
