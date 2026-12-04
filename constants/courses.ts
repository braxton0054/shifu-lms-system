export type CourseLesson = {
  title: string;
  duration: string;
};

export type Course = {
  slug: string;
  title: string;
  description: string;
  level: "Beginner" | "Intermediate";
  category: string;
  lessons: CourseLesson[];
};

export const courses: Course[] = [
  {
    slug: "intro-to-web-development",
    title: "Intro to Web Development",
    description: "Learn how the web works and build your first pages with HTML, CSS and JavaScript.",
    level: "Beginner",
    category: "Web Development",
    lessons: [
      { title: "How the web works", duration: "12 min" },
      { title: "HTML basics", duration: "18 min" },
      { title: "Styling with CSS", duration: "22 min" },
      { title: "Your first JavaScript", duration: "20 min" },
    ],
  },
  {
    slug: "html-and-css-foundations",
    title: "HTML & CSS Foundations",
    description: "Structure and style real pages with semantic markup, layouts and responsive design.",
    level: "Beginner",
    category: "Frontend",
    lessons: [
      { title: "Semantic HTML", duration: "15 min" },
      { title: "CSS selectors", duration: "17 min" },
      { title: "Flexbox layouts", duration: "24 min" },
      { title: "Responsive design", duration: "19 min" },
    ],
  },
  {
    slug: "javascript-essentials",
    title: "JavaScript Essentials",
    description: "Understand variables, functions, arrays and how to make interactive web pages.",
    level: "Intermediate",
    category: "Programming",
    lessons: [
      { title: "Variables and types", duration: "14 min" },
      { title: "Functions", duration: "16 min" },
      { title: "Arrays and objects", duration: "21 min" },
      { title: "DOM events", duration: "23 min" },
    ],
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}
