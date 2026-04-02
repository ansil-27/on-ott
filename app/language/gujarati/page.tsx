import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "Gujarati Movies", description: "Find the best Gujarati OTT movies streaming across various platforms." };
export default function GujaratiMoviesPage() { return <LanguagePageContent language="Gujarati" displayName="Gujarati" />; }