import type { Ref } from "react";
import { cn } from "../../_lib/Cn";
import type { PatientRecord } from "../../_lib/Types";
import { CARD_SIZE_CLASSES, IdCardBack, IdCardFront } from "./CardFaces";

type PrintableCardProps = {
	record: PatientRecord;
	ref: Ref<HTMLDivElement>;
};

/**
 * The node react-to-print clones into its print iframe.
 *
 * Deliberately flat: no perspective, no `transform-3d`, no `backface-hidden`.
 * The on-screen card hides one face by rotating it away from the camera, which
 * is exactly what browsers refuse to rasterise consistently when printing — so
 * here both faces are ordinary boxes laid out side by side.
 *
 * Note the wrapper that hides this on screen lives in the *parent*. react-to-print
 * deep-clones this element and its children only, so an ancestor's `hidden` class
 * never reaches the iframe and the clone lays out normally.
 */
export function PrintableCard({ record, ref }: PrintableCardProps) {
	return (
		<div ref={ref} className="print-sheet flex flex-col items-center gap-8 p-6">
			<figure className="flex flex-col items-center gap-2">
				<IdCardFront
					record={record}
					className={cn(CARD_SIZE_CLASSES, "border-line-strong")}
				/>
				<figcaption className="font-display text-[10px] font-bold tracking-widest text-ink-400 uppercase">
					Front
				</figcaption>
			</figure>

			<figure className="flex flex-col items-center gap-2">
				<IdCardBack
					record={record}
					className={cn(CARD_SIZE_CLASSES, "border-line-strong")}
				/>
				<figcaption className="font-display text-[10px] font-bold tracking-widest text-ink-400 uppercase">
					Back
				</figcaption>
			</figure>
		</div>
	);
}
