import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "Japanese Movies", description: "Discover the best Japanese OTT movies and anime films streaming on Netflix, Crunchyroll and more." };
export default function JapaneseMoviesPage() { return <LanguagePageContent language="Japanese" displayName="Japanese" />; }