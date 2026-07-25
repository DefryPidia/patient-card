import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
	subsets: ["latin"],
	weight: ["500", "600", "700", "800"],
	variable: "--font-plus-jakarta-sans",
	display: "swap",
});

const inter = Inter({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-inter",
	display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
	subsets: ["latin"],
	weight: ["500", "600"],
	variable: "--font-ibm-plex-mono",
	display: "swap",
});

export const metadata: Metadata = {
	title: "Patient ID Registration · Sehati RIMS",
	description: "Register a new patient and generate their printable ID card.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${plusJakartaSans.variable} ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
		>
			<body className="min-h-full bg-canvas font-body text-ink-900">
				{children}
			</body>
		</html>
	);
}
