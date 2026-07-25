import type { ComponentProps, ReactNode } from "react";
import { cn } from "../_lib/Cn";

const VARIANT_CLASSES = {
	primary: "bg-primary text-white hover:bg-primary-dark",
	outline: "border-primary bg-surface text-primary hover:bg-primary-tint-1",
	ghost: "text-ink-500 hover:bg-canvas hover:text-ink-700",
} as const;

type ButtonProps = {
	variant?: keyof typeof VARIANT_CLASSES;
	isLoading?: boolean;
	children: ReactNode;
} & ComponentProps<"button">;

export function Button({
	variant = "primary",
	isLoading = false,
	children,
	className,
	disabled,
	...buttonProps
}: ButtonProps) {
	return (
		<button
			type="button"
			{...buttonProps}
			disabled={disabled || isLoading}
			className={cn(
				"inline-flex h-[42px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-transparent px-6 text-[13.5px] font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:translate-y-px disabled:pointer-events-none disabled:opacity-85",
				VARIANT_CLASSES[variant],
				className,
			)}
		>
			{isLoading ? (
				<span
					className={cn(
						"size-[15px] animate-spin rounded-full border-2",
						variant === "primary"
							? "border-white/40 border-t-white"
							: "border-primary-tint-2 border-t-primary",
					)}
				/>
			) : (
				children
			)}
		</button>
	);
}
