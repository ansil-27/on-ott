"use client";

import { useRouter } from "next/navigation";
import { MdArrowBack } from "react-icons/md";

export default function BackButton() {
    const router = useRouter();
    return (
        <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-1.5 text-sm text-base-content/50 hover:text-primary transition-colors mb-6"
        >
            <MdArrowBack size={16} /> Back
        </button>
    );
}
