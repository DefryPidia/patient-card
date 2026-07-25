"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import { SECTION_IDS } from "../../_lib/Constants";
import type { SectionId } from "../../_lib/Types";

/**
 * Mirrors the rail highlight to whichever section is currently in view inside
 * the scrollable `<main>`. Several sections can be visible at once, so the
 * topmost one wins rather than whichever entry the observer reported last.
 */
export function useActiveSection(
	scrollRootRef: RefObject<HTMLElement | null>,
): SectionId {
	const [activeSection, setActiveSection] = useState<SectionId>(SECTION_IDS[0]);
	const visibleIdsRef = useRef<Set<SectionId>>(new Set());

	useEffect(() => {
		const root = scrollRootRef.current;
		if (!root) return;

		const visibleIds = visibleIdsRef.current;

		const observer = new IntersectionObserver(
			(entries) => {
				console.log("entries", entries);
				for (const entry of entries) {
					const id = entry.target.id as SectionId;
					if (entry.isIntersecting) visibleIds.add(id);
					else visibleIds.delete(id);
				}

				const topmost = SECTION_IDS.find((id) => visibleIds.has(id));
				if (topmost) setActiveSection(topmost);
			},
			{ root, threshold: 0.35 },
		);

		for (const id of SECTION_IDS) {
			const element = document.getElementById(id);
			if (element) observer.observe(element);
		}

		return () => {
			observer.disconnect();
			visibleIds.clear();
		};
	}, [scrollRootRef]);

	return activeSection;
}
