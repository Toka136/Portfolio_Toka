import type { StaticImageData } from "next/image";

export interface Project {
  /** Unique, URL-safe id (used for aria labels and React keys) */
  id: string;
  title: string;
  category: string;
  description: string;
  stack: ReadonlyArray<string>;
  /**
   * Screenshot shown at the top of the card.
   * Drop the file in /public/projects and use a path like "/projects/my-app.png",
   * or import the image and pass it directly. Leave it out to show a placeholder.
   */
  image?: { src: string | StaticImageData; alt: string };
  liveUrl: string;
  /** Leave out for private / client work */
  sourceUrl?: string;
}


export const projects: ReadonlyArray<Project> = [
    {
    id: "enayty",
    title: "Enayty",
    category: "Freelance production web app",
    description:
      "Led the frontend of a production web application — translating requirements into responsive interfaces and implementing frontend functionality across the app.",
    stack: ["Next.js", "React", "TypeScript"],
    image: {
      src: "/projects/enayty.png",
      alt: "Enayty web application home page",
    },
    liveUrl: "https://enaity.net/",
  },
  {
    id: "bookstore",
    title: "BookStore",
    category: "Full-stack e-commerce",
    description:
      "A full-stack bookstore backed by 55 REST API endpoints across 15 modules — authentication, users, books, orders, payments, and admin management — with JWT auth, email verification, password recovery, and role-based authorization.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
    ],
    image: {
      src: "/projects/bookstore.png",
      alt: "BookStore storefront showing the book catalog",
    },
    liveUrl: "https://e-commerce-fullstack-8tow.vercel.app/",
    // TODO: confirm the exact repository URL
    sourceUrl: "https://github.com/Toka136/BookStore",
  },
//   {
//     id: "planit",
//     title: "PlanIt",
//     category: "Full-stack task management",
//     description:
//       "A task manager with JWT authentication and refresh tokens, Redis caching, and Cloudinary uploads — plus search, filtering, sorting, pagination, and task analytics.",
//     stack: [
//       "React",
//       "TypeScript",
//       "Node.js",
//       "Express.js",
//       "MongoDB",
//       "Redis",
//       "Cloudinary",
//     ],
//     image: {
//       src: "/projects/planit.png",
//       alt: "PlanIt dashboard with tasks and analytics",
//     },
//     liveUrl: "https://plan-it-app-ts.vercel.app",
//     sourceUrl: "https://github.com/Toka136/PlanIt-App",
//   },
  
];