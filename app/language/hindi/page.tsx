import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "Hindi Movies", description: "Watch the latest and top-rated Hindi OTT movies on Netflix, Prime Video, Disney+ Hotstar and more." };
export default function HindiMoviesPage() { return <LanguagePageContent language="Hindi" displayName="Hindi" />; }