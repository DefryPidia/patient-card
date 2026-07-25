"use client";

import { Upload } from "lucide-react";

import { useRef, useState } from "react";
import { FieldError } from "../../_components/Fields";
import { cn } from "../../_lib/Cn";
import { ACCEPTED_PHOTO_TYPES, MAX_PHOTO_BYTES } from "../../_lib/Constants";
import { CropModal } from "./CropModal";

type PhotoUploadProps = {
	photo: string;
	onPhotoChange: (dataUrl: string) => void;
	onError: (title: string, message: string) => void;
	error?: string;
};

export function PhotoUpload({
	photo,
	onPhotoChange,
	onError,
	error,
}: PhotoUploadProps) {
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [isDragOver, setIsDragOver] = useState(false);
	const [cropSource, setCropSource] = useState<string | null>(null);

	const handleOpenFileDialog = () => {
		fileInputRef.current?.click();
	};

	const handleFileSelected = (file: File) => {
		if (!ACCEPTED_PHOTO_TYPES.includes(file.type)) {
			onError("Unsupported file type", "Please upload a JPG or PNG image.");
			return;
		}
		if (file.size > MAX_PHOTO_BYTES) {
			onError("File too large", "Photo must be 5 MB or smaller.");
			return;
		}

		const reader = new FileReader();
		reader.onload = () => {
			setCropSource(reader.result as string);
		};
		reader.readAsDataURL(file);
	};

	const handleFileInputChange = (
		event: React.ChangeEvent<HTMLInputElement>,
	) => {
		const file = event.target.files?.[0];
		if (file) handleFileSelected(file);
		// Reset so re-picking the same file still fires a change event.
		event.target.value = "";
	};

	const handleDragOver = (event: React.DragEvent<HTMLButtonElement>) => {
		event.preventDefault();
		setIsDragOver(true);
	};

	const handleDragLeave = (event: React.DragEvent<HTMLButtonElement>) => {
		event.preventDefault();
		setIsDragOver(false);
	};

	const handleDrop = (event: React.DragEvent<HTMLButtonElement>) => {
		event.preventDefault();
		setIsDragOver(false);
		const file = event.dataTransfer.files?.[0];
		if (file) handleFileSelected(file);
	};

	const handleRemovePhoto = () => {
		onPhotoChange("");
	};

	const handleCropApply = (croppedDataUrl: string) => {
		onPhotoChange(croppedDataUrl);
		setCropSource(null);
	};

	const handleCropCancel = () => {
		setCropSource(null);
	};

	return (
		<>
			<input
				ref={fileInputRef}
				type="file"
				accept=".jpg,.jpeg,.png,image/jpeg,image/png"
				onChange={handleFileInputChange}
				className="sr-only"
			/>

			{photo ? (
				<div className="flex items-center gap-6">
					<div className="size-24 shrink-0 overflow-hidden rounded-xl border-2 border-primary-tint-2 shadow-soft">
						{/* biome-ignore lint/performance/noImgElement: in-memory data URL */}
						<img
							src={photo}
							alt="Patient photo preview"
							className="size-full object-cover"
						/>
					</div>
					<div className="text-[12.5px] text-ink-500">
						<strong className="mb-0.5 block text-[13.5px] text-ink-900">
							Photo ready
						</strong>
						Cropped to 1:1 for the ID card.
						<div className="mt-2 flex gap-2">
							<button
								type="button"
								onClick={handleOpenFileDialog}
								className="cursor-pointer py-1 text-[12.5px] font-bold text-primary-dark"
							>
								Change photo
							</button>
							<button
								type="button"
								onClick={handleRemovePhoto}
								className="cursor-pointer py-1 text-[12.5px] font-bold text-danger"
							>
								Remove
							</button>
						</div>
					</div>
				</div>
			) : (
				<button
					type="button"
					onClick={handleOpenFileDialog}
					onDragOver={handleDragOver}
					onDragEnter={handleDragOver}
					onDragLeave={handleDragLeave}
					onDrop={handleDrop}
					className={cn(
						"w-full cursor-pointer rounded-[10px] border-2 border-dashed p-8 text-center transition-colors",
						isDragOver
							? "border-primary bg-primary-tint-1"
							: "border-line-strong bg-surface-alt hover:border-primary hover:bg-primary-tint-1",
					)}
				>
					<span className="mx-auto mb-2 flex size-13 items-center justify-center rounded-full bg-primary-tint-1 text-primary">
						<Upload className="size-6" />
					</span>
					<span className="block text-sm font-semibold text-ink-900">
						Drag &amp; drop a photo here, or{" "}
						<span className="text-primary-dark underline">browse files</span>
					</span>
					<span className="mt-1 block text-xs text-ink-400">
						JPG, JPEG or PNG · Max 5 MB · Will be cropped to 1:1
					</span>
				</button>
			)}

			<div className="mt-2.5">
				<FieldError message={error} />
			</div>

			{cropSource ? (
				<CropModal
					source={cropSource}
					onApply={handleCropApply}
					onCancel={handleCropCancel}
				/>
			) : null}
		</>
	);
}
