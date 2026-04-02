import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "Bengali Movies", description: "Watch the best Bengali OTT movies from Bollywood and Bengali cinema on Netflix, Hoichoi and more." };
export default function BengaliMoviesPage() { return <LanguagePageContent language="Bengali" displayName="Bengali" />; }