type TopbarProps = {
	currentCrumb: string;
};

export function Topbar({ currentCrumb }: TopbarProps) {
	return (
		<header className="flex h-16 items-center justify-between border-b border-line bg-surface px-8 print:hidden">
			<div className="flex items-center gap-2">
				<div className="flex size-9 items-center justify-center rounded-[10px] bg-linear-155 from-primary to-primary-darker font-display text-sm font-extrabold tracking-wide text-white shadow-soft">
					SH
				</div>
				<div className="flex flex-col leading-tight">
					<strong className="font-display text-[15px] font-bold">
						Registration ID
					</strong>
					<span className="text-[11.5px] text-ink-500">
						Rehabilitation Information Management System
					</span>
				</div>
			</div>

			<nav
				aria-label="Breadcrumb"
				className="hidden items-center gap-1.5 text-[13px] text-ink-500 min-[900px]:flex"
			>
				<span>Patient Registry</span>
				<span>/</span>
				<span className="font-semibold text-ink-900">{currentCrumb}</span>
			</nav>
		</header>
	);
}
