import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "Malayalam Movies", description: "Watch the latest and top-rated Malayalam OTT movies on Netflix, Prime Video, Hotstar and more." };
export default function MalayalamMoviesPage() { return <LanguagePageContent language="Malayalam" displayName="Malayalam" />; }