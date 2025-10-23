import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex flex-col items-center justify-center p-6">
      <div className="absolute top-6 right-6">
        <UserButton />
      </div>

      <div className="max-w-2xl text-center space-y-8">
        <div className="space-y-4">
          <div className="inline-block px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 rounded-full text-sm font-medium">
            🚧 Under Construction
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-slate-50 leading-tight">
            Landing Page is under construction...
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-400">
            We're working hard to bring you something amazing. In the meantime,
            feel free to explore what we've built so far.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 text-slate-700 dark:text-slate-300">
          <span>Visit the</span>
          <Button
            asChild
            size="lg"
            className="cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
          >
            <Link href="/workspace">Workspace</Link>
          </Button>
          <span>to explore the features.</span>
        </div>
      </div>
    </div>
  );
}
