"use client";

import { ChevronDown, Search } from "lucide-react";

import { useEffect, useRef, useState } from "react";
import { cn } from "../_lib/Cn";
import { FieldError, StaticLabel } from "./Fields";

type ComboboxProps = {
	id: string;
	label: string;
	value: string;
	options: readonly string[];
	placeholder: string;
	searchPlaceholder: string;
	onSelect: (value: string) => void;
	required?: boolean;
	error?: string;
	className?: string;
};

/** Searchable single-select dropdown (the "Primary Counselor" field). */
export function Combobox({
	id,
	label,
	value,
	options,
	placeholder,
	searchPlaceholder,
	onSelect,
	required,
	error,
	className,
}: ComboboxProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [query, setQuery] = useState("");
	const containerRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const searchRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLUListElement>(null);

	const matches = options.filter((option) =>
		option.toLowerCase().includes(query.trim().toLowerCase()),
	);

	// Close when the click lands outside the combobox.
	useEffect(() => {
		if (!isOpen) return;

		const handleDocumentPointerDown = (event: MouseEvent) => {
			if (!containerRef.current?.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};

		document.addEventListener("mousedown", handleDocumentPointerDown);
		return () =>
			document.removeEventListener("mousedown", handleDocumentPointerDown);
	}, [isOpen]);

	useEffect(() => {
		if (isOpen) searchRef.current?.focus();
	}, [isOpen]);

	const handleToggle = () => {
		setQuery("");
		setIsOpen((previous) => !previous);
	};

	const handleClose = () => {
		setIsOpen(false);
		triggerRef.current?.focus();
	};

	const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setQuery(event.target.value);
	};

	const handleOptionSelect = (option: string) => {
		onSelect(option);
		setIsOpen(false);
		triggerRef.current?.focus();
	};

	const handleSearchKeyDown = (
		event: React.KeyboardEvent<HTMLInputElement>,
	) => {
		if (event.key === "ArrowDown") {
			event.preventDefault();
			listRef.current?.querySelector<HTMLLIElement>("li[data-option]")?.focus();
		} else if (event.key === "Escape") {
			handleClose();
		}
	};

	const handleListKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
		const items = Array.from(
			listRef.current?.querySelectorAll<HTMLLIElement>("li[data-option]") ?? [],
		);
		const currentIndex = items.indexOf(document.activeElement as HTMLLIElement);

		if (event.key === "ArrowDown") {
			event.preventDefault();
			(items[currentIndex + 1] ?? items[0])?.focus();
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			if (currentIndex <= 0) searchRef.current?.focus();
			else items[currentIndex - 1]?.focus();
		} else if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			const option = (document.activeElement as HTMLLIElement)?.dataset.option;
			if (option) handleOptionSelect(option);
		} else if (event.key === "Escape") {
			handleClose();
		}
	};

	return (
		<div className={cn("min-w-0", className)}>
			<StaticLabel htmlFor={id} required={required}>
				{label}
			</StaticLabel>

			<div ref={containerRef} className="relative">
				<button
					ref={triggerRef}
					type="button"
					id={id}
					aria-haspopup="listbox"
					aria-expanded={isOpen}
					onClick={handleToggle}
					className={cn(
						"flex w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] border-[1.5px] px-4 py-[11px] text-left text-sm outline-none",
						isOpen && "border-primary ring-[3px] ring-primary-tint-2",
						error
							? "border-danger bg-danger-tint"
							: !isOpen && "border-line bg-surface",
						value ? "text-ink-900" : "text-ink-400",
					)}
				>
					<span className="truncate">{value || placeholder}</span>
					<ChevronDown
						className={cn(
							"size-[18px] text-ink-400 transition-transform",
							isOpen && "rotate-180",
						)}
					/>
				</button>

				{isOpen ? (
					<div className="absolute top-[calc(100%+6px)] right-0 left-0 z-20 overflow-hidden rounded-[10px] border border-line bg-surface shadow-modal">
						<div className="flex items-center gap-2 border-b border-line px-3 py-2.5 text-ink-400">
							<Search className="size-[15px]" />
							<input
								ref={searchRef}
								type="text"
								value={query}
								onChange={handleQueryChange}
								onKeyDown={handleSearchKeyDown}
								placeholder={searchPlaceholder}
								autoComplete="off"
								className="flex-1 border-none text-[13.5px] text-ink-900 outline-none"
							/>
						</div>

						<ul
							ref={listRef}
							role="listbox"
							aria-label={label}
							onKeyDown={handleListKeyDown}
							className="max-h-[220px] list-none overflow-y-auto p-1.5"
						>
							{matches.length === 0 ? (
								<li className="cursor-default rounded-md px-2.5 py-2.5 text-[13.5px] text-ink-400">
									No {label.toLowerCase()} found
								</li>
							) : (
								matches.map((option) => {
									const isSelected = option === value;

									const handleClick = () => {
										handleOptionSelect(option);
									};

									return (
										<li
											key={option}
											data-option={option}
											role="option"
											aria-selected={isSelected}
											tabIndex={-1}
											onClick={handleClick}
											className={cn(
												"cursor-pointer rounded-md px-2.5 py-2.5 text-[13.5px] outline-none hover:bg-primary-tint-1 hover:text-primary-dark focus:bg-primary-tint-1 focus:text-primary-dark",
												isSelected
													? "bg-primary-tint-1 text-primary-dark"
													: "text-ink-700",
											)}
										>
											{option}
										</li>
									);
								})
							)}
						</ul>
					</div>
				) : null}
			</div>

			<FieldError message={error} />
		</div>
	);
}
