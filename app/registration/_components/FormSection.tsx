import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { RequiredMark } from "../../_components/Fields";
import type { SectionId } from "../../_lib/Types";

type FormSectionProps = {
	id: SectionId;
	/** A lucide-react component, e.g. `Camera` — passed in, not rendered here. */
	icon: LucideIcon;
	title: string;
	subtitle: string;
	required?: boolean;
	children: ReactNode;
};

export function FormSection({
	id,
	icon: SectionIcon,
	title,
	subtitle,
	required,
	children,
}: FormSectionProps) {
	return (
		<div id={id} className="border-b border-line p-8 last:border-b-0">
			<div className="mb-6 flex gap-4">
				<div className="flex size-9.5 shrink-0 items-center justify-center rounded-[10px] bg-primary-tint-1 text-primary-dark">
					<SectionIcon className="size-[18px]" />
				</div>
				<div>
					<h2 className="font-display text-base font-bold">
						{title}
						{required ? <RequiredMark /> : null}
					</h2>
					<p className="mt-0.5 text-[12.5px] text-ink-500">{subtitle}</p>
				</div>
			</div>
			{children}
		</div>
	);
}
