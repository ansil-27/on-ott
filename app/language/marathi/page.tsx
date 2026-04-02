import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "Marathi Movies", description: "Discover the best Marathi OTT movies streaming on Netflix, ZEE5, and more." };
export default function MarathiMoviesPage() { return <LanguagePageContent language="Marathi" displayName="Marathi" />; }