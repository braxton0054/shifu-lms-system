import { BarChart3, BookOpen, Library, Users } from "lucide-react";
import { TFeaturesList } from "@/types";

export const featuresList: TFeaturesList[] = [
  {
    title: "Comprehensive courses",
    description:
      "Access a wide range of courses across various subjects, designed to meet diverse learning needs.",
    icon: BookOpen,
  },
  {
    title: "Interactive learning",
    description:
      "Engage in interactive lessons, quizzes, and activities that enhance understanding and retention of knowledge.",
    icon: Library,
  },
  {
    title: "Progress tracking",
    description:
      "Track your progress and performance with detailed analytics and insights, helping you stay motivated and focused on your learning goals.",
    icon: BarChart3,
  },
  {
    title: "Community support",
    description:
      "Join a vibrant community of learners and educators, where you can share ideas, ask questions, and collaborate on projects.",
    icon: Users,
  },
];