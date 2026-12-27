import { Chrome, Network } from "lucide-react";

import {
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiReactquery,
  SiJest,
  SiMui,
  SiClerk,
  SiJetpackcompose,
  SiPassport,
  SiDotnet,
} from "react-icons/si";

import { RiTailwindCssFill, RiFirebaseLine } from "react-icons/ri";

import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaFigma,
  FaStripe,
} from "react-icons/fa";

import {
  TbBrandJavascript,
  TbBrandTypescript,
  TbBrandKotlin,
  TbBrandNextjs,
  TbBrandRedux,
  TbBrandStorybook,
  TbBrandPhp,
  TbFileTypeXml,
  TbBrandMysql,
  TbBrandPrisma,
  TbBrandCSharp,
} from "react-icons/tb";

const iconMap: Record<string, React.ReactNode> = {
  React: <FaReact className="size-5" />,
  Node: <FaNodeJs className="size-5" />,
  "Node.js": <FaNodeJs className="size-5" />,
  "Express.js": <SiExpress className="size-5" />,
  "Chrome Extension": <Chrome className="size-5" />,
  "REST APIs": <Network className="size-5" />,
  Express: <SiExpress className="size-5" />,
  MongoDB: <SiMongodb className="size-5" />,
  PostgreSQL: <SiPostgresql className="size-5" />,
  Tailwind: <RiTailwindCssFill className="size-5" />,
  Firebase: <RiFirebaseLine className="size-5" />,
  Java: <FaJava className="size-5" />,
  Kotlin: <TbBrandKotlin className="size-5" />,
  TypeScript: <TbBrandTypescript className="size-5" />,
  JavaScript: <TbBrandJavascript className="size-5" />,
  NextJs: <TbBrandNextjs className="size-5" />,
  Figma: <FaFigma className="size-5" />,
  Redux: <TbBrandRedux className="size-5" />,
  RtkQuery: <TbBrandRedux className="size-5" />,
  TanstackQuery: <SiReactquery className="size-5" />,
  Storybook: <TbBrandStorybook className="size-5" />,
  Jest: <SiJest className="size-5" />,
  Mui: <SiMui className="size-5" />,
  Php: <TbBrandPhp className="size-5" />,
  Xml: <TbFileTypeXml className="size-5" />,
  MySql: <TbBrandMysql className="size-5" />,
  Stripe: <FaStripe className="size-5" />,
  Clerk: <SiClerk className="size-5" />,
  JetpackCompose: <SiJetpackcompose className="size-5" />,
  Prisma: <TbBrandPrisma className="size-5" />,
  Passport: <SiPassport className="size-5" />,

  // C# and .NET
  Csharp: <TbBrandCSharp className="size-5" />,
  DotNet: <SiDotnet className="size-5" />,
};

export default iconMap;
