import { redirect } from "next/navigation";

// The app has no landing page — opening "/" drops the user straight into the
// registration form.
export default function Home() {
	redirect("/registration");
}
