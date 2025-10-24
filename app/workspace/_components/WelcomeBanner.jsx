import React from "react";
import { Sparkles } from "lucide-react";

const WelcomeBanner = () => {
  return (
    <div className="relative overflow-hidden p-8 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-700 rounded-2xl shadow-2xl shadow-purple-500/30 border border-purple-500/20">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 animate-pulse"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="h-8 w-8 text-yellow-300 animate-pulse" />
          <h2 className="font-bold text-3xl text-white">
            Welcome to online learning platform
          </h2>
        </div>
        <p className="text-purple-100 text-lg font-medium">
          Learn, Create and Explore your favourite courses
        </p>
      </div>

      <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-400/20 rounded-full blur-3xl"></div>
    </div>
  );
};

export default WelcomeBanner;
