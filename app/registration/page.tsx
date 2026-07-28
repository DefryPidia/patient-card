"use client";

import { Activity, Camera, Check, Phone, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "../_components/Button";
import {
	DateField,
	FieldHint,
	FloatingInput,
	FloatingTextarea,
	RadioPills,
	SelectField,
	StaticLabel,
} from "../_components/Fields";
import { ToastStack, useToasts } from "../_components/Toast";
import { Topbar } from "../_components/Topbar";
import {
	EMPTY_PATIENT_RECORD,
	RELATIONSHIPS,
	SECTION_BY_FIELD,
	THERAPY_PROGRAMS,
	TREATMENT_CLASSES,
} from "../_lib/Constants";
import {
	generateMrn,
	getTodayIso,
	isValidEmail,
	sanitizeNik,
	sanitizePhone,
} from "../_lib/Format";
import { loadPatientRecord, savePatientRecord } from "../_lib/PatientStorage";
import { submitPatientRecord } from "../_lib/SubmitPatient";
import type {
	FieldErrors,
	Gender,
	PatientRecord,
	SectionId,
	TreatmentClass,
} from "../_lib/Types";
import { validatePatientRecord } from "../_lib/Validation";
import { FormSection } from "./_components/FormSection";
import { PhotoUpload } from "./_components/PhotoUpload";
import { SectionRail } from "./_components/SectionRail";
import { useActiveSection } from "./_lib/useActiveSection";

const GENDERS: Gender[] = ["Male", "Female"];
const SAVE_DELAY_MS = 900;

export default function RegistrationPage() {
	const router = useRouter();
	const { toasts, showToast, dismissToast } = useToasts();

	const mainRef = useRef<HTMLElement>(null);
	const timerRef = useRef<number | null>(null);

	const [record, setRecord] = useState<PatientRecord>(EMPTY_PATIENT_RECORD);
	const [errors, setErrors] = useState<FieldErrors>({});
	const [pendingAction, setPendingAction] = useState<
		"draft" | "generate" | null
	>(null);

	const activeSection = useActiveSection(mainRef);

	useEffect(() => {
		function initPatientRecord() {
			const saved = loadPatientRecord();
			if (saved) {
				setRecord(saved);
				return;
			} else {
				setRecord((previous) => ({
					...previous,
					mrn: generateMrn(),
					registrationDate: getTodayIso(),
				}));
			}
		}

		initPatientRecord();
	}, []);

	useEffect(() => {
		return () => {
			if (timerRef.current) window.clearTimeout(timerRef.current);
		};
	}, []);

	const completedSections = useMemo(() => {
		console.log("record", record);
		console.log("record validated", validatePatientRecord(record));
		console.log(
			"final return",
			(["sec-photo", "sec-personal", "sec-medical"] as SectionId[]).filter(
				(sectionId) => {
					const invalidSections = new Set(
						Object.keys(validatePatientRecord(record)).map(
							(field) => SECTION_BY_FIELD[field as keyof PatientRecord],
						),
					);
					return !invalidSections.has(sectionId);
				},
			),
		);

		const invalidSections = new Set(
			Object.keys(validatePatientRecord(record)).map(
				(field) => SECTION_BY_FIELD[field as keyof PatientRecord],
			),
		);
		return (["sec-photo", "sec-personal", "sec-medical"] as SectionId[]).filter(
			(sectionId) => !invalidSections.has(sectionId),
		);
	}, [record]);

	/* ---------------------------------------------------------------- */
	/* Field handlers                                                    */
	/* ---------------------------------------------------------------- */

	const clearFieldError = (field: keyof PatientRecord) => {
		setErrors((previous) => {
			if (!previous[field]) return previous;
			const next = { ...previous };
			delete next[field];
			return next;
		});
	};

	const handleFieldChange = (field: keyof PatientRecord) => (value: string) => {
		setRecord((previous) => ({ ...previous, [field]: value }));
		clearFieldError(field);
	};

	const handleNikChange = (value: string) => {
		setRecord((previous) => ({ ...previous, nik: sanitizeNik(value) }));
	};

	const handlePhoneChange = (value: string) => {
		setRecord((previous) => ({ ...previous, phone: sanitizePhone(value) }));
	};

	const handleEmergencyPhoneChange = (value: string) => {
		setRecord((previous) => ({
			...previous,
			emergencyContactPhone: sanitizePhone(value),
		}));
	};

	const handleEmailBlur = () => {
		const email = record.email.trim();
		if (email && !isValidEmail(email)) {
			setErrors((previous) => ({
				...previous,
				email: "Enter a valid email address.",
			}));
		} else {
			clearFieldError("email");
		}
	};

	const handleGenderChange = (gender: Gender) => {
		setRecord((previous) => ({ ...previous, gender }));
		clearFieldError("gender");
	};

	const handleTreatmentClassChange = (value: string) => {
		setRecord((previous) => ({
			...previous,
			treatmentClass: value as TreatmentClass | "",
		}));
		clearFieldError("treatmentClass");
	};

	/** Expiry can never predate registration, so a stale value is cleared. */
	const handleRegistrationDateChange = (value: string) => {
		setRecord((previous) => ({
			...previous,
			registrationDate: value,
			cardExpiry:
				previous.cardExpiry && previous.cardExpiry < value
					? ""
					: previous.cardExpiry,
		}));
		clearFieldError("registrationDate");
	};

	const handleCounselorSelect = (counselor: string) => {
		setRecord((previous) => ({ ...previous, counselor }));
		clearFieldError("counselor");
	};

	/* ---------------------------------------------------------------- */
	/* Photo handlers                                                    */
	/* ---------------------------------------------------------------- */

	const handlePhotoChange = (dataUrl: string) => {
		setRecord((previous) => ({ ...previous, photo: dataUrl }));
		if (dataUrl) clearFieldError("photo");
	};

	const handlePhotoError = (title: string, message: string) => {
		showToast("error", title, message);
	};

	/* ---------------------------------------------------------------- */
	/* Navigation + form actions                                         */
	/* ---------------------------------------------------------------- */

	const handleSectionNavigate = (sectionId: SectionId) => {
		document
			.getElementById(sectionId)
			?.scrollIntoView({ behavior: "smooth", block: "start" });
	};

	const handleCancel = () => {
		if (
			!window.confirm(
				"Discard this registration? Unsaved changes will be lost.",
			)
		) {
			return;
		}
		setRecord({
			...EMPTY_PATIENT_RECORD,
			mrn: generateMrn(),
			registrationDate: getTodayIso(),
		});
		setErrors({});
		showToast("success", "Cleared", "The form has been reset.");
	};

	const handleSaveDraft = () => {
		setPendingAction("draft");
		timerRef.current = window.setTimeout(() => {
			savePatientRecord(record);
			setPendingAction(null);
			showToast(
				"success",
				"Draft saved",
				"Patient registration draft has been saved.",
			);
		}, SAVE_DELAY_MS);
	};

	const handleGenerateCard = async () => {
		const nextErrors = validatePatientRecord(record);
		setErrors(nextErrors);

		const firstInvalidField = Object.keys(nextErrors)[0] as
			| keyof PatientRecord
			| undefined;

		if (firstInvalidField) {
			showToast(
				"error",
				"Incomplete form",
				"Please complete all required fields before generating the ID card.",
			);
			const sectionId = SECTION_BY_FIELD[firstInvalidField];
			if (sectionId) handleSectionNavigate(sectionId);
			return;
		}

		setPendingAction("generate");
		const result = await submitPatientRecord(record);
		setPendingAction(null);

		// Keep the work either way, so a refresh after a failed save loses nothing.
		savePatientRecord(record);

		if (!result.ok) {
			showToast(
				"error",
				"Could not save to the spreadsheet",
				result.error ?? "Unknown error. Please try again.",
			);
			return;
		}

		// The row landed but Drive rejected the photo — worth saying out loud
		// rather than letting it pass as a clean save.
		if (result.imageError) {
			showToast(
				"error",
				"Photo was not uploaded",
				"The record was saved, but the photo could not be stored in Drive.",
			);
		}

		router.push("/result");
	};

	/* ---------------------------------------------------------------- */

	return (
		<>
			<Topbar currentCrumb="New Patient" />

			<div className="flex h-[calc(100vh-64px)]">
				<SectionRail
					record={record}
					activeSection={activeSection}
					completedSections={completedSections}
					onNavigate={handleSectionNavigate}
				/>

				<main
					ref={mainRef}
					className="flex flex-1 justify-center overflow-y-auto px-8 pt-8 pb-16"
				>
					<div className="w-full max-w-[880px]">
						<div className="mb-6">
							<h1 className="font-display text-[22px] font-bold">
								New Patient Registration
							</h1>
							<p className="mt-1 text-[13.5px] text-ink-500">
								Fill in patient details below — this information will be used to
								generate the patient&apos;s ID card.
							</p>
						</div>

						<form
							noValidate
							onSubmit={(event) => event.preventDefault()}
							className="animate-card-in overflow-hidden rounded-2xl bg-surface shadow-card"
						>
							<FormSection
								id="sec-photo"
								icon={Camera}
								title="Patient Photo"
								subtitle="Used on the printed ID card. Square crop, JPG or PNG, up to 5 MB."
								required
							>
								<PhotoUpload
									photo={record.photo}
									onPhotoChange={handlePhotoChange}
									onError={handlePhotoError}
									error={errors.photo}
								/>
							</FormSection>

							<FormSection
								id="sec-personal"
								icon={User}
								title="Personal Information"
								subtitle="Identity details as they appear on the patient's official ID."
							>
								<div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
									<FloatingInput
										id="fullName"
										label="Full Name"
										required
										value={record.fullName}
										onValueChange={handleFieldChange("fullName")}
										error={errors.fullName}
										autoComplete="off"
										className="sm:col-span-2"
									/>

									<FloatingInput
										id="placeOfBirth"
										label="Place of Birth"
										labelPlacement="top"
										value={record.placeOfBirth}
										onValueChange={handleFieldChange("placeOfBirth")}
										autoComplete="off"
									/>

									<DateField
										id="dateOfBirth"
										label="Date of Birth"
										required
										value={record.dateOfBirth}
										onValueChange={handleFieldChange("dateOfBirth")}
										max={getTodayIso()}
										error={errors.dateOfBirth}
									/>

									<RadioPills
										name="gender"
										label="Gender"
										required
										value={record.gender}
										options={GENDERS}
										onValueChange={handleGenderChange}
										error={errors.gender}
										className="sm:col-span-2"
									/>

									<FloatingInput
										id="nik"
										label="National ID Number (NIK)"
										value={record.nik}
										onValueChange={handleNikChange}
										inputMode="numeric"
										maxLength={16}
										autoComplete="off"
										hint="16-digit number, numbers only."
									/>

									<FloatingInput
										id="phone"
										label="Phone Number"
										value={record.phone}
										onValueChange={handlePhoneChange}
										inputMode="tel"
										autoComplete="off"
									/>

									<FloatingInput
										id="email"
										label="Email"
										type="email"
										value={record.email}
										onValueChange={handleFieldChange("email")}
										onBlur={handleEmailBlur}
										error={errors.email}
										autoComplete="off"
									/>

									<FloatingTextarea
										id="address"
										label="Address"
										value={record.address}
										onValueChange={handleFieldChange("address")}
										className="sm:col-span-2"
									/>
								</div>
							</FormSection>

							<FormSection
								id="sec-medical"
								icon={Activity}
								title="Medical Information"
								subtitle="Program enrollment and care team assignment."
							>
								<div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
									<div className="min-w-0">
										<StaticLabel htmlFor="mrn">
											Medical Record Number
										</StaticLabel>
										<div className="relative">
											<input
												id="mrn"
												readOnly
												tabIndex={-1}
												value={record.mrn}
												className="w-full cursor-not-allowed rounded-[10px] border-[1.5px] border-line bg-surface-alt py-[11px] pr-[90px] pl-4 font-mono text-[14.5px] font-semibold tracking-wide text-ink-700"
											/>
											<span className="absolute top-1/2 right-2 flex -translate-y-1/2 items-center gap-1 rounded-full bg-success-tint px-2 py-1 text-[10px] font-bold text-success">
												<Check className="size-3" />
												Auto
											</span>
										</div>
										<FieldHint>
											Generated automatically on registration.
										</FieldHint>
									</div>

									<DateField
										id="registrationDate"
										label="Registration Date"
										required
										value={record.registrationDate}
										onValueChange={handleRegistrationDateChange}
										error={errors.registrationDate}
									/>

									<SelectField
										id="therapyProgram"
										label="Therapy Program"
										required
										value={record.therapyProgram}
										options={THERAPY_PROGRAMS}
										placeholder="Select a program…"
										onValueChange={handleFieldChange("therapyProgram")}
										error={errors.therapyProgram}
									/>

									<SelectField
										id="treatmentClass"
										label="Treatment Class"
										required
										value={record.treatmentClass}
										options={TREATMENT_CLASSES}
										placeholder="Select a class…"
										onValueChange={handleTreatmentClassChange}
										error={errors.treatmentClass}
									/>

									{/* <Combobox
										id="counselor"
										label="Primary Counselor"
										required
										value={record.counselor}
										options={COUNSELORS}
										placeholder="Select counselor…"
										searchPlaceholder="Search counselor name…"
										onSelect={handleCounselorSelect}
										error={errors.counselor}
									/> */}
									{/* `labelPlacement="top"` so this box lines up with the
									    DateField beside it, which also labels above. */}
									<FloatingInput
										id="counselor"
										label="Primary Counselor"
										labelPlacement="top"
										placeholder="Counselor name…"
										required
										type="text"
										value={record.counselor}
										onValueChange={handleCounselorSelect}
										error={errors.counselor}
									/>

									<DateField
										id="cardExpiry"
										label="Card Expiration Date"
										required
										value={record.cardExpiry}
										onValueChange={handleFieldChange("cardExpiry")}
										min={record.registrationDate || getTodayIso()}
										error={errors.cardExpiry}
									/>
								</div>
							</FormSection>

							<FormSection
								id="sec-additional"
								icon={Phone}
								title="Additional Information"
								subtitle="Emergency contact, kept on file and printed on the back of the card."
							>
								<div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
									<FloatingInput
										id="emergencyContactName"
										label="Emergency Contact Name"
										value={record.emergencyContactName}
										onValueChange={handleFieldChange("emergencyContactName")}
										autoComplete="off"
									/>

									<FloatingInput
										id="emergencyContactPhone"
										label="Emergency Contact Phone"
										value={record.emergencyContactPhone}
										onValueChange={handleEmergencyPhoneChange}
										inputMode="tel"
										autoComplete="off"
									/>

									<SelectField
										id="relationship"
										label="Relationship"
										value={record.relationship}
										options={RELATIONSHIPS}
										placeholder="Select relationship…"
										onValueChange={handleFieldChange("relationship")}
									/>

									<FloatingTextarea
										id="notes"
										label="Notes"
										rows={3}
										value={record.notes}
										onValueChange={handleFieldChange("notes")}
										className="sm:col-span-2"
									/>
								</div>
							</FormSection>

							<div className="sticky bottom-0 z-10 flex flex-wrap justify-end gap-2 border-t border-line bg-surface/92 px-8 py-4 backdrop-blur-sm">
								<Button
									variant="ghost"
									onClick={handleCancel}
									className="max-sm:flex-1"
								>
									Cancel
								</Button>
								<Button
									variant="outline"
									onClick={handleSaveDraft}
									isLoading={pendingAction === "draft"}
									className="max-sm:flex-1"
								>
									Save Draft
								</Button>
								<Button
									variant="primary"
									onClick={handleGenerateCard}
									isLoading={pendingAction === "generate"}
									className="max-sm:flex-1"
								>
									Generate ID Card
								</Button>
							</div>
						</form>
					</div>
				</main>
			</div>

			<ToastStack toasts={toasts} onDismiss={dismissToast} />
		</>
	);
}
