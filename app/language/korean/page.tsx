import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "Korean Movies", description: "Watch the best Korean OTT movies and K-dramas streaming on Netflix, Viki and more." };
export default function KoreanMoviesPage() { return <LanguagePageContent language="Korean" displayName="Korean" />; }