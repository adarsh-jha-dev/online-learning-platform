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
import { Loader2Icon, Sparkle } from "lucide-react";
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
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">
            Create New Course Using AI
          </DialogTitle>
          <DialogDescription asChild>
            <div className="flex flex-col gap-5 mt-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Course Name</Label>
                <Input
                  placeholder="e.g., Introduction to Web Development"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Course Description (Optional)
                </Label>
                <Textarea
                  placeholder="Describe what students will learn in this course..."
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  className="min-h-24 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">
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
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">
                    Difficulty Level
                  </Label>
                  <Select
                    value={formData.level}
                    onValueChange={(value) => handleInputChange("level", value)}
                  >
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Category</Label>
                <Input
                  placeholder="e.g., Programming, Design, Marketing"
                  value={formData.category}
                  onChange={(e) =>
                    handleInputChange("category", e.target.value)
                  }
                  className="h-10"
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">
                    Include Video Content
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Add video resources to each chapter
                  </p>
                </div>
                <Switch
                  checked={formData.includeVideo}
                  onCheckedChange={(checked) =>
                    handleInputChange("includeVideo", checked)
                  }
                />
              </div>

              <Button
                onClick={onGenerateCourse}
                className="w-full h-11 mt-2 cursor-pointer"
                size="lg"
                disabled={loading || !formData.name || !formData.category}
              >
                {loading ? (
                  <Loader2Icon className="animate-spin" />
                ) : (
                  <Sparkle className="mr-2 h-4 w-4" />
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
