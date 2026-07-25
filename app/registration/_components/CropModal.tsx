"use client";

import { X } from "lucide-react";

import { useEffect, useRef, useState } from "react";

/** Edge length of the exported square, in pixels. */
const OUTPUT_SIZE = 480;
const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

type Size = { width: number; height: number };
type Offset = { x: number; y: number };

type DragState = {
	pointerX: number;
	pointerY: number;
	offsetX: number;
	offsetY: number;
};

type CropModalProps = {
	/** Data URL of the file the user picked. */
	source: string;
	onApply: (croppedDataUrl: string) => void;
	onCancel: () => void;
};

/**
 * The stage is a square window with `overflow-hidden`; the image is absolutely
 * positioned behind it and moved with a translate. Zooming and panning only
 * change how the image is displayed — the actual crop happens once, on apply,
 * by mapping the visible rectangle back to source-image pixels and drawing that
 * region onto a canvas.
 */
export function CropModal({ source, onApply, onCancel }: CropModalProps) {
	const stageRef = useRef<HTMLDivElement>(null);
	const imageRef = useRef<HTMLImageElement>(null);
	const dragRef = useRef<DragState | null>(null);

	const [stageSize, setStageSize] = useState(320);
	const [natural, setNatural] = useState<Size>({ width: 0, height: 0 });
	const [zoom, setZoom] = useState(MIN_ZOOM);
	const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
	const [isDragging, setIsDragging] = useState(false);

	// `cover` scale: the smaller side exactly fills the stage, so the image can
	// never be panned far enough to expose a gap.
	const baseScale =
		natural.width && natural.height
			? Math.max(stageSize / natural.width, stageSize / natural.height)
			: 1;
	const scale = baseScale * zoom;
	const displayWidth = natural.width * scale;
	const displayHeight = natural.height * scale;
	const isReady = natural.width > 0 && natural.height > 0;

	const clampOffset = (
		next: Offset,
		width: number,
		height: number,
	): Offset => ({
		x: Math.max(Math.min(0, stageSize - width), Math.min(0, next.x)),
		y: Math.max(Math.min(0, stageSize - height), Math.min(0, next.y)),
	});

	// Keep the stage measurement honest — it is `max-w-80` but shrinks on very
	// narrow screens, and the crop maths depends on its real pixel size.
	useEffect(() => {
		const stage = stageRef.current;
		if (!stage) return;

		const observer = new ResizeObserver((entries) => {
			const width = entries[0]?.contentRect.width;
			if (width) setStageSize(width);
		});
		observer.observe(stage);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") onCancel();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [onCancel]);

	const handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
		const { naturalWidth, naturalHeight } = event.currentTarget;
		const measuredStage =
			stageRef.current?.getBoundingClientRect().width ?? stageSize;
		const nextBaseScale = Math.max(
			measuredStage / naturalWidth,
			measuredStage / naturalHeight,
		);

		setStageSize(measuredStage);
		setNatural({ width: naturalWidth, height: naturalHeight });
		setZoom(MIN_ZOOM);
		setOffset({
			x: (measuredStage - naturalWidth * nextBaseScale) / 2,
			y: (measuredStage - naturalHeight * nextBaseScale) / 2,
		});
	};

	const handleZoomChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const nextZoom = Number(event.target.value) / 100;
		const nextScale = baseScale * nextZoom;
		const ratio = nextScale / scale;
		const center = stageSize / 2;

		// Zoom around the middle of the stage instead of the top-left corner, so
		// whatever the user framed stays framed.
		const nextOffset = {
			x: center - (center - offset.x) * ratio,
			y: center - (center - offset.y) * ratio,
		};

		setZoom(nextZoom);
		setOffset(
			clampOffset(
				nextOffset,
				natural.width * nextScale,
				natural.height * nextScale,
			),
		);
	};

	const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
		if (!isReady) return;
		dragRef.current = {
			pointerX: event.clientX,
			pointerY: event.clientY,
			offsetX: offset.x,
			offsetY: offset.y,
		};
		setIsDragging(true);
		event.currentTarget.setPointerCapture(event.pointerId);
	};

	const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
		const drag = dragRef.current;
		if (!drag) return;

		setOffset(
			clampOffset(
				{
					x: drag.offsetX + (event.clientX - drag.pointerX),
					y: drag.offsetY + (event.clientY - drag.pointerY),
				},
				displayWidth,
				displayHeight,
			),
		);
	};

	const handlePointerUp = () => {
		dragRef.current = null;
		setIsDragging(false);
	};

	const handleApply = () => {
		const image = imageRef.current;
		if (!image || !isReady) return;

		const canvas = document.createElement("canvas");
		canvas.width = OUTPUT_SIZE;
		canvas.height = OUTPUT_SIZE;
		const context = canvas.getContext("2d");
		if (!context) return;

		// Invert the display transform: displayed = source * scale + offset, so
		// the visible square starts at -offset/scale and is stageSize/scale wide.
		const sourceX = -offset.x / scale;
		const sourceY = -offset.y / scale;
		const sourceSize = stageSize / scale;

		context.drawImage(
			image,
			sourceX,
			sourceY,
			sourceSize,
			sourceSize,
			0,
			0,
			OUTPUT_SIZE,
			OUTPUT_SIZE,
		);

		onApply(canvas.toDataURL("image/jpeg", 0.92));
	};

	return (
		<div className="fixed inset-0 z-100 flex items-center justify-center bg-ink-900/50 p-4">
			<div
				role="dialog"
				aria-modal="true"
				aria-label="Adjust photo"
				className="w-full max-w-100 overflow-hidden rounded-2xl bg-surface shadow-modal"
			>
				<div className="flex items-center justify-between border-b border-line px-6 py-4">
					<h3 className="font-display text-[15px] font-bold">Adjust Photo</h3>
					<button
						type="button"
						aria-label="Close"
						onClick={onCancel}
						className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-ink-500 hover:bg-canvas hover:text-ink-900"
					>
						<X />
					</button>
				</div>

				{/* Pointer-drag surface; the zoom slider provides the keyboard path. */}
				<div
					ref={stageRef}
					onPointerDown={handlePointerDown}
					onPointerMove={handlePointerMove}
					onPointerUp={handlePointerUp}
					onPointerCancel={handlePointerUp}
					className={`relative mx-auto mt-6 aspect-square w-full max-w-80 touch-none overflow-hidden rounded-xl bg-[#0f1b2c] ${
						isDragging ? "cursor-grabbing" : "cursor-grab"
					}`}
				>
					{/* biome-ignore lint/performance/noImgElement: local data URL, next/image adds nothing here */}
					<img
						ref={imageRef}
						src={source}
						alt=""
						draggable={false}
						onLoad={handleImageLoad}
						style={{
							width: displayWidth || undefined,
							height: displayHeight || undefined,
							transform: `translate(${offset.x}px, ${offset.y}px)`,
						}}
						className="absolute top-0 left-0 max-w-none origin-top-left select-none"
					/>
					<div className="pointer-events-none absolute inset-0 rounded-xl border-2 border-white/85 shadow-[0_0_0_999px_rgb(15_27_44/0.35)_inset]" />
				</div>

				<div className="mx-auto flex max-w-80 items-center gap-4 px-6 pt-4">
					<label
						htmlFor="cropZoom"
						className="text-xs font-semibold text-ink-500"
					>
						Zoom
					</label>
					<input
						id="cropZoom"
						type="range"
						min={MIN_ZOOM * 100}
						max={MAX_ZOOM * 100}
						value={Math.round(zoom * 100)}
						onChange={handleZoomChange}
						className="flex-1 accent-primary"
					/>
				</div>

				<div className="flex justify-end gap-2 p-6">
					<button
						type="button"
						onClick={onCancel}
						className="flex h-[42px] cursor-pointer items-center rounded-[10px] px-6 text-[13.5px] font-bold text-ink-500 hover:bg-canvas hover:text-ink-700"
					>
						Cancel
					</button>
					<button
						type="button"
						onClick={handleApply}
						className="flex h-[42px] cursor-pointer items-center rounded-[10px] bg-primary px-6 text-[13.5px] font-bold text-white hover:bg-primary-dark"
					>
						Apply Crop
					</button>
				</div>
			</div>
		</div>
	);
}
