"use client";

import { Check, TriangleAlert, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "../_lib/Cn";

const AUTO_DISMISS_MS = 4500;

export type ToastTone = "success" | "error";

export type Toast = {
	id: number;
	tone: ToastTone;
	title: string;
	message: string;
};

/** Owns the toast queue plus its auto-dismiss timers. */
export function useToasts() {
	const [toasts, setToasts] = useState<Toast[]>([]);
	const nextIdRef = useRef(0);
	const timersRef = useRef<number[]>([]);

	const dismissToast = useCallback((id: number) => {
		setToasts((previous) => previous.filter((toast) => toast.id !== id));
	}, []);

	const showToast = useCallback(
		(tone: ToastTone, title: string, message: string) => {
			nextIdRef.current += 1;
			const id = nextIdRef.current;
			setToasts((previous) => [...previous, { id, tone, title, message }]);
			const timer = window.setTimeout(() => dismissToast(id), AUTO_DISMISS_MS);
			timersRef.current.push(timer);
		},
		[dismissToast],
	);

	useEffect(() => {
		const timers = timersRef;
		return () => {
			for (const timer of timers.current) {
				window.clearTimeout(timer);
			}
		};
	}, []);

	return { toasts, showToast, dismissToast };
}

type ToastStackProps = {
	toasts: Toast[];
	onDismiss: (id: number) => void;
};

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
	return (
		<div className="fixed top-5 right-5 z-200 flex w-[min(340px,calc(100vw-40px))] flex-col gap-2.5 print:hidden">
			{toasts.map((toast) => (
				<ToastCard key={toast.id} toast={toast} onDismiss={onDismiss} />
			))}
		</div>
	);
}

type ToastCardProps = {
	toast: Toast;
	onDismiss: (id: number) => void;
};

function ToastCard({ toast, onDismiss }: ToastCardProps) {
	const isSuccess = toast.tone === "success";

	const handleDismiss = () => {
		onDismiss(toast.id);
	};

	return (
		<output
			className={cn(
				"flex animate-toast-in items-start gap-2.5 rounded-[10px] border-l-4 bg-surface p-4 shadow-modal",
				isSuccess ? "border-l-success" : "border-l-danger",
			)}
		>
			<div
				className={cn(
					"flex size-[22px] shrink-0 items-center justify-center rounded-full",
					isSuccess
						? "bg-success-tint text-success"
						: "bg-danger-tint text-danger",
				)}
			>
				{isSuccess ? (
					<Check className="size-[13px]" />
				) : (
					<TriangleAlert className="size-[13px]" />
				)}
			</div>

			<div className="flex-1 text-[13px] leading-snug text-ink-700">
				<strong className="block text-[13.5px] text-ink-900">
					{toast.title}
				</strong>
				{toast.message}
			</div>

			<button
				type="button"
				aria-label="Dismiss"
				onClick={handleDismiss}
				className="cursor-pointer leading-none text-ink-400 hover:text-ink-700"
			>
				<X className="size-3.5" />
			</button>
		</output>
	);
}
