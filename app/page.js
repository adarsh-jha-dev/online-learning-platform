// import { Button } from "@/components/ui/button";
// import Link from "next/link";
// import { UserButton } from "@clerk/nextjs";

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex flex-col items-center justify-center p-6">
//       <div className="absolute top-6 right-6">
//         <UserButton />
//       </div>

//       <div className="max-w-2xl text-center space-y-8">
//         <div className="space-y-4">
//           <div className="inline-block px-4 py-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 rounded-full text-sm font-medium">
//             🚧 Under Construction
//           </div>

//           <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-slate-50 leading-tight">
//             Landing Page is under construction...
//           </h1>

//           <p className="text-lg text-slate-600 dark:text-slate-400">
//             We're working hard to bring you something amazing. In the meantime,
//             feel free to explore what we've built so far.
//           </p>
//         </div>

//         <div className="flex items-center justify-center gap-3 text-slate-700 dark:text-slate-300">
//           <span>Visit the</span>
//           <Button
//             asChild
//             size="lg"
//             className="cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
//           >
//             <Link href="/workspace">Workspace</Link>
//           </Button>
//           <span>to explore the features.</span>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import React from "react";

import { BookOpen, Zap, BarChart2, Youtube, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { UserButton, useAuth } from "@clerk/nextjs";

export default function LandingPage() {
  const { userId } = useAuth();
  const iconSize = "w-10 h-10";

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <nav className="sticky top-0 bg-gray-900 bg-opacity-80 backdrop-blur-md z-50 border-b border-gray-700">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            LearnAI
          </h1>

          <div className="flex items-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-full duration-300 cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
            >
              <Link href="/workspace">
                {userId ? "Go to Workspace" : "Get Started"}
              </Link>
            </Button>

            {userId && <UserButton afterSignOutUrl="/" />}
          </div>
        </div>
      </nav>

      <header className="container mx-auto px-6 pt-24 pb-32 text-center">
        <h2 className="text-5xl font-extrabold mb-4 md:text-6xl">
          Create & Master Courses{" "}
          <span className="text-purple-400">Instantly</span> with AI
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
          Our platform builds your entire curriculum, generates all your
          content, and finds relevant videos, so you can focus on learning and
          teaching.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-1 px-10 rounded-full text-lg transition duration-300 shadow-lg transform hover:scale-105 cursor-pointer hover:shadow-xl"
        >
          <Link href="/workspace/my-learning">
            {userId ? "Continue Learning" : "Start Building for Free"}
          </Link>
        </Button>
      </header>

      <section id="features" className="py-20 bg-gray-800">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-16">
            The Future of Learning, Powered by AI
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={
                <Zap
                  className={`${iconSize} text-purple-400`}
                  strokeWidth={2}
                />
              }
              title="AI Course Creator"
              description="Just provide a topic. Our AI instantly generates a comprehensive course structure with multiple modules and lessons."
            />
            <FeatureCard
              icon={
                <BookOpen
                  className={`${iconSize} text-pink-400`}
                  strokeWidth={2}
                />
              }
              title="AI Content Generation"
              description="Go from outline to full content in seconds. AI writes detailed articles, summaries, and quizzes for every lesson."
            />
            <FeatureCard
              icon={
                <BarChart2
                  className={`${iconSize} text-green-400`}
                  strokeWidth={2}
                />
              }
              title="Smart Progress Tracking"
              description="Enroll in courses and visually track your completion, quiz scores, and learning streaks from one dashboard."
            />
            <FeatureCard
              icon={
                <Youtube
                  className={`${iconSize} text-red-400`}
                  strokeWidth={2}
                />
              }
              title="AI Video Suggestions"
              description="Our AI enriches your learning by automatically finding and suggesting relevant YouTube videos for every topic."
            />
          </div>
        </div>
      </section>

      <section id="why-us" className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold mb-4">Why Choose LearnAI?</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We solve the biggest problems in e-learning so you can focus on what
            matters.
          </p>
        </div>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          <MergedBenefitCard
            icon={
              <Brain className="w-8 h-8 text-purple-400" strokeWidth={2.5} />
            }
            problem="Staring at a blank page, unsure how to structure a course?"
            solution="Our AI acts as your co-creator, building a course outline and writing all the content in minutes."
          />
          <MergedBenefitCard
            icon={
              <Youtube className="w-8 h-8 text-red-400" strokeWidth={2.5} />
            }
            problem="Wasting hours hunting for good supplementary videos?"
            solution="We automatically find and embed high-quality YouTube videos to match your lessons, creating a rich media experience."
          />
          <MergedBenefitCard
            icon={
              <BarChart2 className="w-8 h-8 text-green-400" strokeWidth={2.5} />
            }
            problem="Struggling to manage courses and track learner engagement?"
            solution="Our unified dashboard lets you monitor progress, scores, and activity from one intuitive platform."
          />
        </div>
      </section>

      <section className="bg-gray-800 py-20 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-extrabold mb-4">
            Ready to Build Your AI-Powered Course?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join thousands of creators and learners who are building the future
            of education. It's free to get started.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-1 px-6 md:px-10 rounded-full text-base md:text-lg transition duration-300 shadow-lg transform hover:scale-105 cursor-pointer hover:shadow-xl"
          >
            <Link href="/workspace">
              {userId ? (
                "Create Course"
              ) : (
                <>
                  <span className="hidden sm:inline">
                    Start for Free, No Credit Card Required
                  </span>
                  <span className="sm:hidden">Start for Free</span>
                </>
              )}
            </Link>
          </Button>
        </div>
      </section>

      <footer className="bg-gray-900 py-10">
        <div className="container mx-auto px-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} LearnAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-gray-900 p-6 rounded-lg shadow-xl border border-gray-700 transform transition duration-500 hover:scale-105 hover:border-purple-400">
      <div className="mb-4">{icon}</div>
      <h4 className="text-2xl font-bold mb-2">{title}</h4>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

function MergedBenefitCard({ icon, problem, solution }) {
  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700 flex flex-col hover:scale-105 hover:border-purple-400 transition duration-500">
      <div className="flex-shrink-0 mb-5">{icon}</div>
      <div>
        <h4 className="text-xl font-semibold text-gray-300 mb-3">{problem}</h4>
        <p className="text-lg text-gray-400 leading-relaxed">
          <span className="text-green-400 font-medium">Solution:</span>{" "}
          {solution}
        </p>
      </div>
    </div>
  );
}
