import { ExperienceThread, type Experience } from "./thread"
import bigscalLogo from "../assets/bigscal-logo.png";
import leafdriveLogo from "../assets/leafdrive-logo.png";
import dominantLogo from "../assets/dominant-logo.png";
import breifcase from "../assets/breifcase.png";

export function ExperienceSection() {
  const experiences: Experience[] = [
    {
      id: "4",
      company: "Freelance",
      role: "Self-Employed Full Stack Developer",
      details: "Developing custom e-commerce management software and automation solutions to streamline multi-marketplace business operations.",
      startDate: "Jan 2026",
      endDate: "Present",
      level: "company",
      logo: breifcase,
      replies: [
        {
          id: "4-1",
          company: "Freelance",
          role: "Full Stack Developer",
          details: "Building scalable e-commerce solutions, marketplace automation tools, and business management systems.",
          startDate: "Jan 2026",
          endDate: "Present",
          level: "position",
          replies: [
            {
              id: "4-1-1",
              company: "Freelance",
              role: "Self-Employed Full Stack Developer",
              details: [
                "Developed custom e-commerce management software that streamlined multi-marketplace operations and contributed to scaling business revenue by 5x.",
                "Built bulk listing automation with category-specific, auto-filled templates, reducing listing time and manual data entry across marketplaces.",
                "Developed a Chrome extension to automate advertising campaign monitoring and optimize ad spend.",
                "Integrated REST APIs and built responsive interfaces to improve operational efficiency and simplify workflows."
              ],
              tech: [
                "React",
                "Node.js",
                "Express.js",
                "PostgreSQL",
                "REST APIs",
                "Chrome Extension"
              ],
              startDate: "Jan 2026",
              endDate: "Present",
              level: "detail",
              replies: [],
            },
          ],
        },
      ],
    },

    {
      id: "1",
      company: "Bigscal Technologies Pvt. Ltd.",
      role: "React Developer",
      details: "A software engineering company where I transitioned from intern to full-time React developer.",
      startDate: "May 2025",
      endDate: "Dec 2025",
      level: "company",
      logo: bigscalLogo,
      replies: [
        {
          id: "1-1",
          company: "Bigscal Technologies Pvt. Ltd.",
          role: "React.js Developer",
          details: "Converted to full-time developer after completing my internship based on performance.",
          startDate: "Oct 2025",
          endDate: "Dec 2025",
          level: "position",
          replies: [
            {
              id: "1-1-1",
              company: "Bigscal Technologies Pvt. Ltd.",
              role: "React.js Developer",
              details: [
                "Created small reusable components to keep the UI clean and easier to maintain.",
                "Integrated Redux and RTK Query logic to handle state and API calls.",
                "Built simple and responsive UI screens using Tailwind CSS",
                "Improved my understanding of React best practices while working on real project tasks.",
                "Collaborated with backend teams to streamline API calls and reduce redundant network calls."
              ],
              tech: [ "React", "Tailwind", "Redux", "RtkQuery", "TanstackQuery", "Storybook", "Jest"],
              startDate: "Oct 2025",
              endDate: "Dec 2025",
              level: "detail",
              replies: [],
            },
          ],
        },

        {
          id: "1-2",
          company: "Bigscal Technologies Pvt. Ltd.",
          role: "React.js Trainee",
          details: "Started as an intern learning production-grade frontend architecture and modern tooling.",
          startDate: "May 2025",
          endDate: "Sep 2025",
          level: "position",
          replies: [
            {
              id: "1-2-1",
              company: "BIGSCAL TECHNOLOGIES Pvt. Ltd.",
              role: "React.js Intern",
              details: [
                "Developed UI screens using *React, Tailwind, and MUI*, focusing on reusable and scalable component patterns.",
                "Integrated *Redux Toolkit*, *RTK Query*, and *TanStack Query* for data management and API caching.",
                "Learned how to structure and document reusable UI components using Storybook as part of my frontend training",
                "Learned best practices for writing maintainable and testable code.",
                "Gained hands-on experience in writing testable components using *Jest*."
              ],
              tech: ["React", "Tailwind", "Mui", "Redux", "RtkQuery", "TanstackQuery", "Storybook","NextJs", "Jest"],
              startDate: "May 2025",
              endDate: "Sep 2025",
              level: "detail",
              replies: [],
            },
          ],
        },
      ],
    },

    {
      id: "2",
      company: "Leafdrive IT Solutions",
      role: "Frontend Development Intern",
      details: "A modern IT services company where I completed my BE final-year internship focused on frontend engineering.",
      startDate: "Jan 2025",
      endDate: "Apr 2025",
      level: "company",
      logo: leafdriveLogo,
      replies: [
        {
          id: "2-1",
          company: "LeafDrive IT Solutions",
          role: "React.js Intern",
          details: "Worked closely with the frontend team and learned how production React apps are structured and shipped.",
          startDate: "Jan 2025",
          endDate: "Apr 2025",
          level: "position",
          replies: [
            {
              id: "2-1-1",
              company: "LeafDrive IT Solutions",
              role: "React.js Intern",
              details: [
                "Built *HouseFusion*, my BE final-year project — a property listing and management platform with role-based access.",
                "Learned core React concepts including components, hooks, state management, and routing.",
                "Developed reusable UI components and optimized state flow for smoother interactions.",
                "Integrated REST APIs for user auth, property uploads, and dashboard data handling.",
                "Followed best practices like clean folder structure and modular component architecture."
              ],
              tech: ["React", "JavaScript", "Redux"],
              startDate: "Jan 2024",
              endDate: "Jun 2024",
              level: "detail",
              replies: [],
            },
          ],
        },
      ],
    },

    {
      id: "3",
      company: "Dominant Infotech",
      role: "Software Development Intern",
      details: "A development-focused IT firm where I completed my final-year diploma internship.",
      startDate: "Jan 2023",
      endDate: "Jun 2023",
      level: "company",
      logo: dominantLogo,
      replies: [
        {
          id: "3-1",
          company: "Dominant Infotech",
          role: "Android Developer Intern",
          details: "Contributed to real client projects and learned production-level development practices.",
          startDate: "May 2021",
          endDate: "April 2022",
          level: "position",
          replies: [
            {
              id: "3-1-1",
              company: "Dominant Infotech",
              role: "Software Development Intern",
              details: [
                "Built *Smart RTO* as my final-year diploma project.",
                "Worked with *Java, Kotlin, XML*, and *MySQL* for Android + backend features.",
                "Implemented clean UI layouts in XML and connected them with Kotlin/Java logic.",
                "Designed MySQL schema for storing user records, vehicle information.",
                "Gained a strong foundation in backend workflows, API integration, and debugging."
              ],
              tech: ["Java", "Kotlin", "Php", "Xml", "MySql"],
              startDate: "May 2021",
              endDate: "April 2022",
              level: "detail",
              replies: [],
            },
          ],
        },
      ],
    },
  ];

  return (
    <div className="space-y-7 px-3 py-5 sm:space-y-8 sm:p-6 [--branch:12px] sm:[--branch:20px]">
      {experiences.map((exp) => (
        <ExperienceThread key={exp.id} experience={exp} />
      ))}
    </div>
  )
}