import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "Kannada Movies", description: "Find the best Kannada OTT movies streaming on Netflix, Prime Video, Zee5 and more." };
export default function KannadaMoviesPage() { return <LanguagePageContent language="Kannada" displayName="Kannada" />; }