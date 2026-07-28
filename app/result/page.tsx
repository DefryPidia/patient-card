"use client";

import { ArrowLeft, Printer, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import { Button } from "../_components/Button";
import { Topbar } from "../_components/Topbar";
import { formatDisplayDate } from "../_lib/Format";
import { loadPatientRecord } from "../_lib/PatientStorage";
import type { PatientRecord } from "../_lib/Types";
import { IdCard } from "./_components/IdCard";
import { PrintableCard } from "./_components/PrintableCard";

/**
 * Injected into the print iframe by react-to-print.
 *
 * `print-color-adjust: exact` is the important line: browsers strip background
 * colours and images from printouts by default, which would silently drop the
 * card's gradient header, the class badge and the barcode (a repeating gradient).
 */
const PRINT_PAGE_STYLE = `
	@page {
		size: auto;
		margin: 14mm;
	}

	/* Deliberately outside @media print: this stylesheet is only ever loaded into
	   the print iframe, and keeping it unconditional means it applies no matter
	   how the browser sequences the media switch. */
	html, body {
		background: #ffffff;
		-webkit-print-color-adjust: exact;
		print-color-adjust: exact;
	}

	.print-sheet, .print-sheet * {
		-webkit-print-color-adjust: exact;
		print-color-adjust: exact;
	}

	/* Never split a card across two pages. */
	.print-sheet figure {
		break-inside: avoid;
		page-break-inside: avoid;
	}
`;

export default function ResultPage() {
	const router = useRouter();

	// `undefined` = still reading storage, `null` = nothing to show.
	const [record, setRecord] = useState<PatientRecord | null | undefined>(
		undefined,
	);
	const [isFlipped, setIsFlipped] = useState(false);
	const printRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		function checkRecord() {
			const saved = loadPatientRecord();
			setRecord(saved);

			if (!saved) router.replace("/registration");
		}

		checkRecord();
	}, [router]);

	/* next/font declares its CSS variables on a class attached to <html>, and the
	   print iframe gets a fresh <html> without it. Copying the root class onto the
	   iframe body keeps `--font-display` / `--font-mono` resolvable, otherwise the
	   printed card silently falls back to a generic sans-serif. */
	const rootClassName =
		typeof document === "undefined" ? "" : document.documentElement.className;

	const printCard = useReactToPrint({
		contentRef: printRef,
		documentTitle: record?.mrn ? `Patient ID ${record.mrn}` : "Patient ID Card",
		bodyClass: rootClassName,
		pageStyle: PRINT_PAGE_STYLE,
	});

	const handleFlipCard = () => {
		setIsFlipped((previous) => !previous);
	};

	const handleBackToEdit = () => {
		router.push("/registration");
	};

	const handlePrint = () => {
		printCard();
	};

	if (!record) {
		return (
			<>
				<Topbar currentCrumb="ID Card" />
				<main className="flex flex-1 items-center justify-center p-8 text-sm text-ink-500">
					{record === undefined
						? "Loading card…"
						: "No patient data found. Redirecting…"}
				</main>
			</>
		);
	}

	const summaryItems = [
		{ label: "Full Name", value: record.fullName || "—" },
		{ label: "Medical Record No.", value: record.mrn || "—" },
		{ label: "Therapy Program", value: record.therapyProgram || "—" },
		{ label: "Treatment Class", value: record.treatmentClass || "Standard" },
		{ label: "Primary Counselor", value: record.counselor || "—" },
		{
			label: "Registration Date",
			value: formatDisplayDate(record.registrationDate),
		},
	];

	return (
		<>
			<Topbar currentCrumb="ID Card" />

			<main className="flex justify-center px-8 pt-8 pb-16 print:p-0">
				<div className="w-full max-w-[880px]">
					<div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
						<Button variant="ghost" onClick={handleBackToEdit}>
							<ArrowLeft />
							Back to Edit
						</Button>
						<h1 className="font-display text-[19px] font-bold">
							ID Card Preview
						</h1>
						<Button variant="outline" onClick={handlePrint}>
							<Printer />
							Print
						</Button>
					</div>

					<div className="flex justify-center py-6 print:hidden">
						<IdCard record={record} isFlipped={isFlipped} />
					</div>

					<button
						type="button"
						onClick={handleFlipCard}
						className="mx-auto mt-2 flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12.5px] font-bold text-primary-dark hover:bg-primary-tint-1 print:hidden"
					>
						<RefreshCw />
						Flip card
					</button>

					<dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 rounded-2xl bg-surface px-8 py-6 shadow-card min-[460px]:grid-cols-2 min-[700px]:grid-cols-3 print:hidden">
						{summaryItems.map((item) => (
							<div key={item.label}>
								<dt className="mb-0.5 text-[11px] font-semibold text-ink-400">
									{item.label}
								</dt>
								<dd className="text-[13.5px] font-semibold text-ink-900">
									{item.value}
								</dd>
							</div>
						))}
					</dl>
				</div>
			</main>

			{/* Hidden on screen. The `hidden` sits on this wrapper, not on the node
			    react-to-print clones, so the clone renders at full size in the iframe.
			    `print:block` additionally makes a plain browser Ctrl+P print this flat
			    sheet instead of the unprintable 3D card. */}
			<div className="hidden print:block">
				<PrintableCard ref={printRef} record={record} />
			</div>
		</>
	);
}
