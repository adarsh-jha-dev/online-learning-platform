import { BookOpen, Gift, Sparkles } from "lucide-react";
import React from "react";

const ChapterTopicList = ({ course }) => {
  const courseLayout = course?.courseJson?.course;

  return (
    <div className="flex flex-col items-center justify-center mt-10 pb-10">
      <div className="flex items-center gap-3 mb-10">
        <BookOpen className="h-8 w-8 text-purple-400" />
        <h2 className="font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          Chapters & Topics
        </h2>
      </div>

      {courseLayout?.chapters.map((chapter, chapterIndex) => (
        <div
          key={chapterIndex}
          className="flex flex-col items-center w-full max-w-4xl"
        >
          {/* Chapter Header */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 shadow-xl border border-purple-500/30 min-w-[320px] transform hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-center gap-2 justify-center mb-2">
                <Sparkles className="h-4 w-4 text-yellow-300" />
                <h2 className="text-center text-sm font-semibold text-purple-100">
                  Chapter {chapterIndex + 1}
                </h2>
              </div>

              <h2 className="font-bold text-xl text-center text-white mb-3">
                {chapter.chapterName}
              </h2>

              <div className="flex justify-between items-center gap-6 text-xs text-purple-100 bg-purple-900/30 rounded-lg p-2">
                <span className="flex items-center gap-1">
                  <span className="font-medium">Duration:</span>{" "}
                  {chapter?.duration}
                </span>
                <span className="flex items-center gap-1">
                  <span className="font-medium">Topics:</span>{" "}
                  {chapter?.topics?.length}
                </span>
              </div>
            </div>
          </div>

          {/* Topics */}
          <div className="w-full">
            {chapter?.topics.map((topic, topicIndex) => (
              <div className="flex flex-col items-center" key={topicIndex}>
                {/* Connector Line */}
                <div className="h-10 bg-gradient-to-b from-purple-500/50 to-pink-500/50 w-1 shadow-lg shadow-purple-500/30"></div>

                {/* Topic Item */}
                <div className="flex items-center gap-8 w-full justify-center">
                  {/* Left Topic (even indices) */}
                  <div
                    className={`${
                      topicIndex % 2 === 0 ? "opacity-100" : "opacity-0"
                    } max-w-xs transition-all duration-300`}
                  >
                    <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-purple-500/30 rounded-lg p-3 shadow-lg hover:shadow-purple-500/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02]">
                      <p className="text-sm text-gray-300 text-right">
                        {topic}
                      </p>
                    </div>
                  </div>

                  {/* Topic Number Circle */}
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative bg-gradient-to-br from-purple-600 to-pink-600 rounded-full h-12 w-12 flex items-center justify-center text-white font-bold shadow-xl border-2 border-purple-400/30 group-hover:scale-110 transition-transform duration-300">
                      {topicIndex + 1}
                    </div>
                  </div>

                  {/* Right Topic (odd indices) */}
                  <div
                    className={`${
                      topicIndex % 2 !== 0 ? "opacity-100" : "opacity-0"
                    } max-w-xs transition-all duration-300`}
                  >
                    <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-purple-500/30 rounded-lg p-3 shadow-lg hover:shadow-purple-500/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02]">
                      <p className="text-sm text-gray-300">{topic}</p>
                    </div>
                  </div>
                </div>

                {/* End of Chapter Celebration */}
                {topicIndex === chapter?.topics?.length - 1 && (
                  <>
                    <div className="h-10 bg-gradient-to-b from-pink-500/50 to-purple-500/50 w-1 shadow-lg shadow-pink-500/30"></div>

                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full blur opacity-50 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                      <div className="relative bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full p-4 shadow-xl border-2 border-yellow-400/50 group-hover:scale-110 transition-transform duration-300">
                        <Gift className="h-8 w-8 text-white" />
                      </div>
                    </div>

                    <div className="h-10 bg-gradient-to-b from-purple-500/50 to-pink-500/50 w-1 shadow-lg shadow-purple-500/30"></div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Finish Badge */}
      <div className="relative group mt-6">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl blur opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="relative bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 shadow-2xl border-2 border-green-400/30 min-w-[200px] transform hover:scale-[1.05] transition-all duration-300">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="h-5 w-5 text-yellow-300 animate-pulse" />
            <h2 className="font-bold text-2xl text-white">Course Complete!</h2>
            <Sparkles className="h-5 w-5 text-yellow-300 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChapterTopicList;
