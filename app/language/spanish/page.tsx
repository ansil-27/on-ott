import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "Spanish Movies", description: "Watch the best Spanish OTT movies and series streaming on Netflix, Prime Video and more." };
export default function SpanishMoviesPage() { return <LanguagePageContent language="Spanish" displayName="Spanish" />; }