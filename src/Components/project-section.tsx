import ProjectCard from "./project-item";

interface Project {
  id: string;
  image: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  details?: string[];
  link?: string;
  github: string;
  video?: string;
  svg?: React.ReactNode;
}

const PROJECTS: Project[] = [
  {
  id: "1",
  image: "/housefusion.png",
  title: "HouseFusion – Real Estate Platform",
  shortDescription:
    "A next-generation real estate platform connecting buyers and sellers with smart search, secure payments, and role-based dashboards.",
  fullDescription:
    "HouseFusion.io is a modern real estate platform I built for my BE final-year project. It brings buyers, sellers, and admins together in one seamless system with secure payments, role-based access, AI-powered property search, and a complete booking workflow. The platform focuses on clean UI, smooth user experience, and production-ready features using a full MERN-style tech stack with PostgreSQL and Stripe.",
  details: [
    "Role-based user management for Buyers, Sellers, and Admins",
    "Enterprise authentication using Clerk with complete profile controls",
    "Property listing lifecycle including create, update, and showcase",
    "Cloudinary integration for fast and optimized image storage",
    "Secure payments and booking with Stripe integration",
    "Visit scheduling system with deposit and OTP verification",
    "Direct inquiry system for communication between buyers and sellers",
    "Automated emails (Nodemailer) and real-time SMS alerts (Twilio)",
    "Admin dashboard for analytics, user management, and content moderation",
    "Fully responsive UI built with clean component structure"
  ],
  svg: (
    <svg viewBox="0 0 93 102" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full stroke-ring" stroke-width="2px" stroke-linecap="round" stroke-linejoin="round"><path d="M45.97 50.1951V85.6851L30.51 76.7551V55.4651L18.14 48.3151V69.6151L2.66992 60.6851V25.1951L22.6699 20.3551L24.3199 19.9551L38.14 39.2551L45.97 50.1951Z" stroke-linejoin="round"/><path d="M50.5098 47.905V47.925H50.5198V47.905H50.5098Z" stroke-linejoin="round"/><path d="M30.51 13.2949V16.8649L24.3199 19.9549L22.6699 20.3549L2.66992 25.1949L22.6699 15.1949L30.51 13.2949Z" stroke-linejoin="round"/><path d="M58.3403 57.7749V64.4349L52.1504 60.8649L58.3403 57.7749Z" stroke-linejoin="round"/><path d="M90.71 26.085V89.965L70.71 99.965V36.085L72.15 35.365L77.5299 32.675L90.71 26.085Z" stroke-linejoin="round"/><path d="M68.1697 34.615L57.6097 28.525L34.2097 15.015L31.0297 13.175L30.5098 12.875V19.795L47.5597 43.755L50.5098 47.905V47.925L52.1498 50.215V53.765L58.3397 57.335V64.435L52.1498 60.865V67.955L58.3397 71.525V78.625L52.1498 75.055V89.255L70.7097 99.965V36.085L68.1697 34.615ZM58.3397 50.235L52.5597 46.905L52.1498 46.665V39.565L58.3397 43.145V50.235Z" stroke-linejoin="round"/><path d="M58.3403 43.1449V43.575L52.1504 46.6649V39.5649L58.3403 43.1449Z" stroke-linejoin="round"/><path d="M90.7097 26.085L77.5297 32.675L72.1498 35.365L70.7097 36.085L68.1697 34.615L57.6097 28.525L34.2097 15.015L31.0297 13.175L30.5098 12.875L50.5098 2.875L90.7097 26.085Z" stroke-linejoin="round"/><path d="M50.5104 47.905V47.925L45.9703 50.195L38.1404 39.255L24.3203 19.955L30.5104 16.865V19.795L47.5603 43.755L50.5104 47.905Z" stroke-linejoin="round"/><path d="M52.1498 60.8651V67.955L58.3397 71.5251V71.9651L52.1498 75.0551V82.595L45.9697 85.685V50.1951L50.5098 47.925H50.5198L52.1498 50.2151V53.765L58.3397 57.3351V57.7751L52.1498 60.8651Z" stroke-linejoin="round"/><path d="M30.5096 55.465V63.4349L18.1396 69.6149V48.3149L30.5096 55.465Z" stroke-linejoin="round"/><path d="M58.3403 43.575V50.2349L52.5603 46.9049L52.1504 46.6649L58.3403 43.575Z" stroke-linejoin="round"/><path d="M58.3403 71.9651V78.6251L52.1504 75.0551L58.3403 71.9651Z" stroke-linejoin="round"/></svg>
  ),
  technologies: [
    "React", 
    "Node", 
    "Express", 
    "PostgreSQL", 
    "Stripe",
    "Clerk"
  ],
  link: "https://housefusion.onrender.com/",       
  video: "https://res.cloudinary.com/dsks6akuy/video/upload/v1746001640/Screenrecording_20250430_134242_hoxmow.mp4", // Optional (YouTube demo)
  github: "https://github.com/mihirshiroya/housefusion"
}
  ,
  {
  id: "2",
  image: "/roadmap-zero-to-hero.png",
  title: "Roadmap Zero to Hero",
  shortDescription:
    "A developer-focused learning platform offering guided roadmaps, quizzes, project ideas, and progress tracking.",
  fullDescription:
    "Roadmap Zero to Hero is a complete learning and guidance platform built to help developers grow from beginner to advanced levels. It provides structured learning paths, adaptive quizzes, AI-powered project recommendations, and detailed progress analytics. The platform focuses on clarity, motivation, and helping learners follow the right steps in their development journey.",
  details: [
    "Interactive and well-structured roadmaps for all developer levels",
    "Adaptive quiz system that adjusts difficulty based on user performance",
    "AI-generated project recommendations tailored to user interests",
    "Progress analytics with visual reports and skill insights",
    "Secure authentication using Clerk and JWT tokens",
    "Clean and responsive UI built for smooth user experience"
  ],
   svg: (
   <svg viewBox="0 0 86 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full stroke-ring" stroke-width="2px" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12.2227V82.3727L9.65 86.7827V16.6327L2 12.2227Z" stroke-linejoin="round"/><path d="M63.14 47.5126V117.663L55.49 113.253V43.1025L63.14 47.5126Z" stroke-linejoin="round"/><path d="M36.39 84.6825V102.222L28.75 97.8125V80.2725L36.39 84.6825Z" stroke-linejoin="round"/><path d="M36.39 58.3827V75.9127L29.65 72.0226L28.75 71.5027V53.9727L29.65 54.4927L36.39 58.3827Z" stroke-linejoin="round"/><path d="M36.39 32.0731V49.6131L29.65 45.7231L28.75 45.2031V27.6631L29.65 28.1831L36.39 32.0731Z" stroke-linejoin="round"/><path d="M83.1399 37.5127V107.663L63.1399 117.663V47.5127L75.4899 41.3427L83.1399 37.5127Z" stroke-linejoin="round"/><path d="M56.39 22.0731L36.39 32.0731L29.65 28.1831L28.75 27.6631L29.65 27.2131L48.75 17.6631L56.39 22.0731Z" stroke-linejoin="round"/><path d="M56.3899 22.0732V39.6132L36.3899 49.6132V32.0732L56.3899 22.0732Z" stroke-linejoin="round"/><path d="M55.49 74.1625V75.1325L36.39 84.6825L28.75 80.2725L48.75 70.2725L55.49 74.1625Z" stroke-linejoin="round"/><path d="M28.7499 27.6628V45.2028L29.6499 45.7228V53.5228L28.7499 53.9728V71.5028L29.6499 72.0228V76.7828L9.6499 86.7828V16.6328L21.9999 10.4628L29.6499 6.63281V27.2128L28.7499 27.6628Z" stroke-linejoin="round"/><path d="M29.65 6.63269L22 10.4626L9.65 16.6327L2 12.2227L22 2.22266L29.65 6.63269Z" stroke-linejoin="round"/><path d="M55.49 47.8627V48.8326L36.39 58.3827L29.65 54.4927L28.75 53.9727L29.65 53.5226L48.75 43.9727L55.49 47.8627Z" stroke-linejoin="round"/><path d="M55.4899 48.833V66.363L36.3899 75.913V58.3831L55.4899 48.833Z" stroke-linejoin="round"/><path d="M55.4899 75.1328V92.6728L36.3899 102.223V84.6828L55.4899 75.1328Z" stroke-linejoin="round"/><path d="M83.14 37.5126L75.49 41.3425L63.14 47.5126L55.49 43.1025L75.49 33.1025L83.14 37.5126Z" stroke-linejoin="round"/></svg>
  ),
  technologies: [
    "React",
    "Node",
    "Express",
    "MongoDB",
    "Clerk",
  ],
  link: "https://roadmap-zero-to-hero.onrender.com/", 
  video: "https://res.cloudinary.com/dsks6akuy/video/upload/v1745997279/Screenrecording_20250430_123306_ejgre1.mp4",               // optional
  github: "https://github.com/mihirshiroya/roadmap-zero-to-hero"
},
  {
  id: "3",
  image: "/travel-buddy.png",
  title: "Travel Buddy",
  shortDescription:
    "A mobile travel companion app built with Jetpack Compose and Firebase, featuring place discovery, search, filters, and personalized travel planning.",
  fullDescription:
    "Travel Buddy is a full-stack travel solution built using Kotlin and Jetpack Compose with Firebase as the backend. The app helps users explore Gujarat’s popular destinations with rich visuals, category-based filtering, search functionality, and a smooth authentication flow. Users can manage profiles, see travel plans, and save favorites through an integrated wishlist feature. Designed with a clean UI and modern Android development practices, the app offers a simple and enjoyable travel discovery experience.",
  details: [
    "Discover curated tourist attractions across Gujarat with images and descriptions",
    "Category filtering for quick exploration (heritage, beaches, temples, etc.)",
    "Instant search functionality to find places easily",
    "Secure user authentication using Firebase Authentication",
    "Personalized profile section with editable user details",
    "Wishlist functionality to save favorite destinations",
    "Clean and responsive UI built using Jetpack Compose and Coil for image loading"
  ],
   svg: (
    <svg className="h-full w-full stroke-ring" viewBox="0 0 101 123" fill="none" xmlns="http://www.w3.org/2000/svg" stroke-width="2px" stroke-linecap="round" stroke-linejoin="round"><path d="M60.4199 47.83H60.4299C60.4299 47.83 60.5099 47.7801 60.5499 47.7601L60.4199 47.83Z" stroke-linejoin="round"/><path d="M76.03 72.72L68.36 68.29C67.63 64.66 66.5401 61.03 65.0901 57.4C64.1901 55.13 63.1401 52.86 61.9601 50.6C61.4701 49.66 60.9601 48.74 60.4301 47.84C60.4701 47.81 60.51 47.78 60.55 47.76L60.42 47.83C58.51 44.51 56.3501 41.41 53.9301 38.51C53.8001 38.33 53.65 38.16 53.49 37.98C53.41 37.87 53.3101 37.75 53.2001 37.64C52.3701 36.66 51.5001 35.7 50.6001 34.76V36.48C50.6001 37.83 50.36 38.94 49.86 39.79C49.52 40.43 49.03 40.92 48.41 41.27C47.66 41.69 46.8501 41.86 45.9501 41.75H45.9401C45.4501 41.71 44.9501 41.58 44.4301 41.38C44.0101 41.21 43.57 41 43.12 40.74L37.03 37.22L35.65 36.42V45C35.65 45.3 35.6301 45.57 35.5801 45.82C35.4501 46.59 35.1101 47.13 34.5701 47.44C33.9801 47.78 33.2701 47.77 32.4301 47.4C32.2601 47.33 32.09 47.24 31.91 47.14L31.5901 46.96L24.4301 42.82V45.15C24.5901 45.72 24.7601 46.3 24.9401 46.88C25.3201 48.11 25.72 49.33 26.16 50.53C26.44 51.33 26.74 52.13 27.05 52.92L31.91 55.72V68.59L28.17 66.43L10.2201 35.47C10.0401 36.65 9.86008 37.84 9.71008 39.04C9.55008 40.24 9.47009 41.48 9.47009 42.77C9.47009 52.13 12.3401 61.83 18.0701 71.86C23.8101 81.89 30.91 89.39 39.39 94.36V102.94C34.21 99.95 29.35 96.02 24.8 91.14C20.26 86.26 16.3001 80.92 12.9301 75.12C9.57005 69.31 6.90006 63.23 4.94006 56.88C2.98006 50.53 2 44.38 2 38.45C2 32.52 2.98006 27.5 4.94006 23.42C6.90006 19.33 9.57005 16.33 12.9301 14.41L14.5801 13.59C17.5701 12.27 20.98 11.78 24.8 12.09C25.06 12.11 25.3201 12.14 25.5901 12.17C29.9101 12.67 34.51 14.32 39.39 17.13C45.29 20.54 50.71 25.05 55.65 30.66C57.05 32.23 58.4001 33.89 59.7001 35.63C60.9301 37.26 62.12 38.96 63.27 40.73C64.58 42.75 65.8001 44.78 66.9301 46.81C68.8301 50.27 70.4701 53.75 71.8201 57.24C73.8201 62.36 75.21 67.52 76.03 72.72Z" stroke-linejoin="round"/><path d="M53.9302 38.5101L48.4102 41.27C49.0302 40.92 49.5201 40.43 49.8601 39.8C50.3601 38.94 50.6002 37.83 50.6002 36.48V34.7601C51.5002 35.7001 52.3702 36.66 53.2002 37.64C53.3102 37.75 53.4101 37.87 53.4901 37.98C53.6501 38.16 53.8002 38.3301 53.9302 38.5101Z" stroke-linejoin="round"/><path d="M51.9102 45.72L44.2002 49.58L34.3502 54.5001L31.9102 55.72L27.0502 52.92C26.7402 52.13 26.4402 51.33 26.1602 50.53L31.8202 47.7001L32.4302 47.4C33.2702 47.77 33.9802 47.7801 34.5702 47.4401L41.0702 44.1901L45.4602 41.9901L51.9102 45.72Z" stroke-linejoin="round"/><path d="M45.1101 91.5001L39.3901 94.36C30.9101 89.39 23.8102 81.89 18.0702 71.86C12.3402 61.83 9.47021 52.13 9.47021 42.77C9.47021 41.48 9.55021 40.24 9.71021 39.04C9.86021 37.84 10.0402 36.65 10.2202 35.47L28.1702 66.4301L31.9102 68.59L34.3002 67.4L35.7302 66.6801C35.6802 67.2901 35.6501 67.93 35.6501 68.6C35.6501 68.91 35.6602 69.22 35.6702 69.53C35.8402 74.59 37.4702 79.79 40.5502 85.11C41.9402 87.51 43.4601 89.6401 45.1101 91.5001Z" stroke-linejoin="round"/><path d="M32.4302 47.4L31.8202 47.7001L26.1602 50.53C25.7202 49.33 25.3202 48.1101 24.9402 46.8801C24.7602 46.3001 24.5902 45.72 24.4302 45.15V42.8201L31.5902 46.96L31.9102 47.14C32.0902 47.24 32.2602 47.33 32.4302 47.4Z" stroke-linejoin="round"/><path d="M98.6401 107.45L93.4102 110.44L73.4102 120.44L78.6401 117.45L98.6401 107.45Z" stroke-linejoin="round"/><path d="M51.3701 96.9501L39.3901 102.94V94.36L45.1101 91.5001C47.0201 93.6801 49.1101 95.4901 51.3701 96.9501Z" stroke-linejoin="round"/><path d="M66.6799 96.81C67.4299 95.74 68.0499 94.5001 68.5499 93.0701C69.0499 91.6401 69.2999 89.96 69.2999 88.03C69.2999 87.15 69.2599 86.26 69.1599 85.37C68.7199 80.85 67.1199 76.23 64.3899 71.52C61.9299 67.27 59.0599 63.85 55.7899 61.27C54.7299 60.43 53.62 59.6701 52.47 59.0101C52.24 58.8801 52.0199 58.75 51.7999 58.64C47.7699 56.46 44.2799 56.0401 41.3199 57.3801L40.5499 57.7601C39.2699 58.4901 38.24 59.4901 37.46 60.7601C36.5 62.3201 35.92 64.3 35.73 66.68C35.68 67.29 35.6499 67.93 35.6499 68.6C35.6499 68.91 35.6599 69.22 35.6699 69.53C35.8399 74.59 37.4699 79.79 40.5499 85.11C41.9399 87.51 43.4599 89.64 45.1099 91.5C47.0199 93.68 49.1099 95.4901 51.3699 96.9501C51.7299 97.1801 52.1 97.41 52.47 97.62C54.15 98.59 55.7399 99.22 57.2399 99.52C58.7299 99.81 60.1399 99.9 61.4399 99.8L73.4099 120.44L78.6399 117.45L66.6799 96.81ZM59.3899 89.58C59.2999 89.65 59.2099 89.7001 59.1099 89.7601C57.9199 90.4401 56.5599 90.56 55.0299 90.15C54.2299 89.93 53.37 89.56 52.47 89.04C52.1 88.83 51.7499 88.6 51.3999 88.36C49.3299 86.93 47.5399 84.95 46.0299 82.42C45.9599 82.31 45.89 82.21 45.83 82.1C44.03 78.98 43.1199 75.92 43.1199 72.92C43.1199 71.83 43.24 70.86 43.48 70.03C43.9 68.58 44.69 67.52 45.83 66.87C47.64 65.84 49.85 66.08 52.47 67.59C55.09 69.1 57.2999 71.41 59.1099 74.53C60.9099 77.65 61.8199 80.71 61.8199 83.71C61.8199 86.55 60.9999 88.51 59.3899 89.58Z" stroke-linejoin="round"/><path d="M61.8202 83.71C61.8202 86.55 61.0001 88.51 59.3901 89.58C59.3001 89.65 59.2101 89.7001 59.1101 89.7601C57.9201 90.4401 56.5602 90.56 55.0302 90.15C54.2302 89.93 53.3702 89.56 52.4702 89.04C52.1002 88.83 51.7501 88.6 51.4001 88.36C49.3301 86.93 47.5402 84.95 46.0302 82.42C45.9602 82.31 45.8902 82.21 45.8302 82.1C44.0302 78.98 43.1201 75.92 43.1201 72.92C43.1201 71.83 43.2402 70.86 43.4802 70.03C43.9002 68.58 44.6902 67.5201 45.8302 66.8701C47.6402 65.8401 49.8502 66.08 52.4702 67.59C55.0902 69.1 57.3001 71.41 59.1101 74.53C60.9101 77.65 61.8202 80.71 61.8202 83.71Z" stroke-linejoin="round"/><path d="M51.9102 45.72V52.08L47.0602 54.5101L41.3202 57.3801L40.5502 57.7601C39.2702 58.4901 38.2402 59.4901 37.4602 60.7601C36.5002 62.3201 35.9202 64.3001 35.7302 66.6801L34.3002 67.4L31.9102 68.59V55.72L34.3502 54.5001L44.2002 49.58L51.9102 45.72Z" stroke-linejoin="round"/><path d="M45.9401 41.7501L45.4601 41.9901L41.0701 44.1901L34.5701 47.4401C35.1101 47.1301 35.4501 46.59 35.5801 45.83C35.6301 45.57 35.65 45.3001 35.65 45.0001V36.42L37.03 37.22L43.12 40.7401C43.57 41.0001 44.0101 41.2101 44.4301 41.3801C44.9501 41.5801 45.4501 41.7101 45.9401 41.7501Z" stroke-linejoin="round"/><path d="M96.03 62.72L87.13 67.17L81.38 70.05L76.03 72.72C75.21 67.52 73.8201 62.36 71.8201 57.24C70.4701 53.75 68.8301 50.2701 66.9301 46.8101C65.8001 44.7801 64.58 42.75 63.27 40.73C62.12 38.96 60.9301 37.2601 59.7001 35.6301C58.4001 33.8901 57.05 32.23 55.65 30.66C50.71 25.05 45.29 20.5401 39.39 17.1301C34.51 14.3201 29.9101 12.67 25.5901 12.17C25.3201 12.14 25.06 12.11 24.8 12.09C20.98 11.78 17.5701 12.27 14.5801 13.59L32.9301 4.41003C36.3001 2.49003 40.26 1.72002 44.8 2.09002C49.35 2.47002 54.21 4.15006 59.39 7.13006C68.48 12.3801 76.44 20.25 83.27 30.73C90.09 41.22 94.34 51.88 96.03 62.72Z" stroke-linejoin="round"/><path d="M89.3 78.03C89.3 79.96 89.05 81.6401 88.55 83.0701C88.05 84.5001 87.4301 85.7401 86.6801 86.8101L80.63 89.84L66.6801 96.8101C67.4301 95.7401 68.05 94.5001 68.55 93.0701C69.05 91.6401 69.3 89.96 69.3 88.03C69.3 87.15 69.26 86.2601 69.16 85.3701C68.72 80.8501 67.12 76.23 64.39 71.52C61.93 67.27 59.06 63.85 55.79 61.27C54.73 60.43 53.6201 59.6701 52.4701 59.0101C52.2401 58.8801 52.02 58.75 51.8 58.64C47.77 56.46 44.2801 56.0401 41.3201 57.3801L47.0601 54.5101L51.91 52.08L60.42 47.83H60.4301C60.9601 48.74 61.4701 49.66 61.9601 50.6C63.1401 52.86 64.1901 55.13 65.0901 57.4C66.5401 61.03 67.63 64.66 68.36 68.29L76.03 72.72L81.38 70.05L87.13 67.17C88.58 70.85 89.3 74.47 89.3 78.03Z" stroke-linejoin="round"/><path d="M98.6401 107.45L78.6401 117.45L66.6802 96.8101L80.6301 89.84L86.6802 86.8101L98.6401 107.45Z" stroke-linejoin="round"/></svg>
      
  ),
  technologies: [
    "Kotlin",
    "JetpackCompose",
    "Firebase",
  ], 
  video: "https://res.cloudinary.com/dsks6akuy/video/upload/v1746004569/Screenrecording_20250430_143531_x4ieec.mp4",       
  github: "https://github.com/mihirshiroya/Travel-Buddy"
}
,
  {
  id: "4",
  image: "/auth-template.png",
  title: "Secure Auth Template",
  shortDescription:
    "A complete authentication starter kit with Passport JWT, secure cookies, email flows, and a modern React frontend.",
  fullDescription:
    "This Auth Template is a production-ready authentication starter kit that I built to simplify secure user onboarding for any full-stack application. It includes JWT access and refresh tokens with automatic rotation, Google OAuth integration, email-based verification, and secure HTTP-only cookie handling. The backend is powered by Node, PostgreSQL, and Prisma, while the frontend uses React 19 with Redux Toolkit and React Query. Designed with a clean and responsive UI, this template makes it easy to plug in authentication to new or existing projects.",
  details: [
    "Secure JWT authentication with access/refresh token rotation",
    "Google OAuth 2.0 for one-click social login",
    "Email verification and password reset flows",
    "HTTP-only cookie storage to prevent XSS attacks",
    "Security features like rate limiting, CORS setup, Helmet, and input validation",
    "PostgreSQL + Prisma for type-safe and structured database operations",
    "Modern frontend using React 19, Redux Toolkit, and React Query",
    "Responsive UI built with TailwindCSS for desktop and mobile users"
  ],
   svg: (
    <svg className="h-full w-full stroke-ring" viewBox="0 0 86 108" fill="none" xmlns="http://www.w3.org/2000/svg" stroke-width="2px" stroke-linecap="round" stroke-linejoin="round"><path d="M52.9602 85.52L53.2402 85.38V84.96C53.1502 85.15 53.0602 85.34 52.9602 85.52Z" stroke-linejoin="round"/><path d="M52.9602 85.52L53.2402 85.38V84.96C53.1502 85.15 53.0602 85.34 52.9602 85.52Z" stroke-linejoin="round"/><path d="M33.2402 60.57V95.38C39.4502 96.76 44.6303 95.4 48.7903 91.3C48.9403 91.16 49.0802 91.01 49.2202 90.86C50.7002 89.31 51.9502 87.53 52.9602 85.52L53.2402 85.38V84.96C54.7402 81.79 55.6803 78.05 56.0803 73.76L53.2402 72.12L33.2402 60.57ZM33.2402 60.57L28.4202 57.79L10.4001 47.39C10.2701 46.5 10.2102 45.81 10.2102 45.29V22.49L22.5303 24.3L30.2102 25.43L33.2402 25.88V60.57ZM53.2402 36.68L33.2402 16.52L30.2102 16.07L22.5303 14.94L2.53027 12V38.88C2.53027 50.04 5.42021 61.86 11.2102 74.34C17.0002 86.83 24.3502 96.92 33.2402 104.63C40.2602 106.65 46.3101 106.07 51.4001 102.89H51.4102C52.7702 102.03 54.0503 101 55.2703 99.78C56.5103 98.54 57.6203 97.17 58.5803 95.68C60.5803 92.65 62.0104 89.11 62.8804 85.06C63.6004 81.81 63.9502 78.24 63.9502 74.34V47.47L53.2402 36.68Z" stroke-linejoin="round"/><path d="M30.4001 37.39L23.5903 40.79L10.4001 47.39C10.2701 46.5 10.2102 45.81 10.2102 45.29V22.49L22.5303 24.3L30.2102 25.43V35.29C30.2102 35.81 30.2701 36.5 30.4001 37.39Z" stroke-linejoin="round"/><path d="M33.2402 39.0299V60.5699L28.4202 57.7899L10.4001 47.3899L23.5903 40.7899L30.4001 37.3899L33.2402 39.0299Z" stroke-linejoin="round"/><path d="M52.9602 85.52C51.9502 87.53 50.7002 89.31 49.2202 90.86C49.0802 91.01 48.9403 91.16 48.7903 91.3C44.6303 95.4 39.4502 96.76 33.2402 95.38L46.9702 88.52L52.9602 85.52Z" stroke-linejoin="round"/><path d="M53.2402 72.1201V84.9601C53.1502 85.1501 53.0602 85.3401 52.9602 85.5201L46.9702 88.5201L33.2402 95.3801V60.5701L53.2402 72.1201Z" stroke-linejoin="round"/><path d="M53.2402 6.52L38.7803 13.75L33.2402 16.52L30.2102 16.07L22.5303 14.94L2.53027 12L22.5303 2L53.2402 6.52Z" stroke-linejoin="round"/><path d="M83.9502 37.47L63.9502 47.47L53.2402 36.68L33.2402 16.52L38.7803 13.75L53.2402 6.52002L83.9502 37.47Z" stroke-linejoin="round"/><path d="M83.9502 37.47V64.34C83.9502 75.5 81.0603 83.98 75.2703 89.78C73.3703 91.68 71.3003 93.14 69.0603 94.13L68.9702 94.17L51.4102 102.88C52.7702 102.03 54.0503 101 55.2703 99.78C56.5103 98.54 57.6203 97.17 58.5803 95.68C60.5803 92.65 62.0104 89.11 62.8804 85.06C63.6004 81.81 63.9502 78.24 63.9502 74.34V47.47L83.9502 37.47Z" stroke-linejoin="round"/><path d="M69.5002 93.9099L69.0603 94.1299" stroke-linejoin="round"/><path d="M51.4001 102.89L50.6104 103.28" stroke-linejoin="round"/></svg>
  ),
  technologies: [
    "React",
    "Redux",
    "TanstackQuery",
    "Tailwind",
    "Node",
    "Express",
    "PostgreSQL",
    "Prisma",
    "Passport",
  ],
  github: "https://github.com/mihirshiroya/role-based-auth-template"
},
];

export default function ProjectsSection() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-5xl">
        <div className="divided-rows divide-y divide-dashed divide-divider">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

//projects
//real estate
//travel buddy
//roadmap hero to zero
//multi auth
//productivity app

//progress indicator