import type { Metadata } from "next";
import LanguagePageContent from "@/app/components/LanguagePageContent";
export const metadata: Metadata = { title: "English Movies", description: "Stream the best English OTT movies and Hollywood films on Netflix, Prime Video, Apple TV+ and more." };
export default function EnglishMoviesPage() { return <LanguagePageContent language="English" displayName="English" />; }