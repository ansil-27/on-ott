import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "Tamil Movies", description: "Discover the best Tamil OTT movies available on Netflix, Prime Video, Sun NXT, Hotstar and more." };
export default function TamilMoviesPage() { return <LanguagePageContent language="Tamil" displayName="Tamil" />; }