import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dr. Alicia Website | Cozy Digital",
  description:
    "Dr. Alicia unified wellness hub — the live website built from the GitHub repo at kaysongt/dralicia.",
};

export default function DrAliciaWebsitePage() {
  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <div className="flex items-center gap-3 border-b border-zinc-700 bg-zinc-900 px-4 py-1.5 text-zinc-100">
        <Link href="/projects?folder=dr-alicia" className="text-sm font-medium hover:text-amber-300">
          &larr; Dr. Alicia workspace
        </Link>
        <a href="https://dralicia.vercel.app/" target="_blank" rel="noreferrer" className="ml-auto text-sm text-amber-200 hover:text-amber-100">
          Open full site &nearr;
        </a>
      </div>
      <iframe
        src="https://dralicia.vercel.app/"
        title="Dr. Alicia Unified Wellness Hub"
        className="flex-1 w-full border-0"
        sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
      />
    </div>
  );
}
