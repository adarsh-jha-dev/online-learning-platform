"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const AddNewCourseDialog = ({ children }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    noOfChapters: 1,
    includeVideo: false,
    level: "beginner",
    category: "",
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
  };

  const onGenerateCourse = async () => {
    setLoading(true);
    try {
      const result = await axios.post("/api/generate-course-layout", {
        ...formData,
      });

      if (result.data.resp == "limit exceed") {
        toast.warning("please subscribe to plan!");
        router.push("/workspace/billing");
        return;
      }

      setOpen(false);

      setFormData({
        name: "",
        description: "",
        noOfChapters: 1,
        includeVideo: false,
        level: "beginner",
        category: "",
      });

      router.push("/workspace/edit-course/" + result.data.cid);
    } catch (error) {
      console.log(error);
      toast.error("Failed to generate course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl w-[95vw] sm:w-full bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400" />
            Create New Course Using AI
          </DialogTitle>
          <DialogDescription asChild>
            <div className="flex flex-col gap-4 sm:gap-5 mt-4 sm:mt-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-300">
                  Course Name
                </Label>
                <Input
                  placeholder="e.g., Introduction to Web Development"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="h-10 bg-gray-700/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-300">
                  Course Description (Optional)
                </Label>
                <Textarea
                  placeholder="Describe what students will learn in this course..."
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  className="min-h-20 sm:min-h-24 resize-none bg-gray-700/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-300">
                    Number of Chapters
                  </Label>
                  <Input
                    placeholder="e.g., 5"
                    type="number"
                    min="1"
                    max="50"
                    value={formData.noOfChapters}
                    onChange={(e) =>
                      handleInputChange("noOfChapters", e.target.value)
                    }
                    className="h-10 bg-gray-700/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-300">
                    Difficulty Level
                  </Label>
                  <Select
                    value={formData.level}
                    onValueChange={(value) => handleInputChange("level", value)}
                  >
                    <SelectTrigger className="h-10 bg-gray-700/50 border-gray-600 text-white focus:border-purple-500 transition-colors">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      <SelectItem
                        value="beginner"
                        className="text-white hover:bg-gray-700"
                      >
                        Beginner
                      </SelectItem>
                      <SelectItem
                        value="intermediate"
                        className="text-white hover:bg-gray-700"
                      >
                        Intermediate
                      </SelectItem>
                      <SelectItem
                        value="advanced"
                        className="text-white hover:bg-gray-700"
                      >
                        Advanced
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-300">
                  Category
                </Label>
                <Input
                  placeholder="e.g., Programming, Design, Marketing"
                  value={formData.category}
                  onChange={(e) =>
                    handleInputChange("category", e.target.value)
                  }
                  className="h-10 bg-gray-700/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 transition-colors"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-700/30 border border-gray-600/50 rounded-lg hover:border-purple-500/50 transition-colors gap-3 sm:gap-0">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium text-gray-300">
                    Include Video Content
                  </Label>
                  <p className="text-xs text-gray-400">
                    Add video resources to each chapter
                  </p>
                </div>
                <Switch
                  checked={formData.includeVideo}
                  onCheckedChange={(checked) =>
                    handleInputChange("includeVideo", checked)
                  }
                  className="data-[state=checked]:bg-purple-600"
                />
              </div>

              <Button
                onClick={onGenerateCourse}
                className="w-full h-11 mt-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50 hover:scale-[1.02] cursor-pointer"
                size="lg"
                disabled={loading || !formData.name || !formData.category}
              >
                {loading ? (
                  <Loader2 className="animate-spin h-5 w-5" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                {loading ? "Generating" : "Generate"} Course
              </Button>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default AddNewCourseDialog;
