import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "Telugu Movies", description: "Explore the best Telugu OTT movies streaming on Aha, Netflix, Prime Video and Disney+ Hotstar." };
export default function TeluguMoviesPage() { return <LanguagePageContent language="Telugu" displayName="Telugu" />; }