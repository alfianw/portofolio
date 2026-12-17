import putoiPnjImage from "../assets/putoi-pnj.png";
import kitaskuImage from "../assets/kitasku.png";
import fasqindoImage from "../assets/fasqindo.png";
import nftImage from "../assets/nft.png";
import baydulsImage from "../assets/bayduls.png";
import movieKuyImage from "../assets/movieKuy.png";
import spaceImage from "../assets/space.png";
import todoImage from "../assets/Todo-App.png";
import urlShorteningImage from "../assets/url-shortening.png";
import roomHomepageImage from "../assets/room-homepage.png";
import emailSubscriptionImage from "../assets/emailSubscriptionPage.png";
import ecommerceProductImage from "../assets/ecommerce-product-page-main.png";
import bandarPlastikImage from "../assets/bandarplastik.png";
import bookshelfImage from "../assets/book.png";

import golangIcon from "../assets/skills/golang.svg";
import angularIcon from "../assets/skills/angular.svg";
import reactIcon from "../assets/skills/react.svg";
import javaIcon from "../assets/skills/java.svg";
import postgresqlIcon from "../assets/skills/postgresql.svg";
import javascriptIcon from "../assets/skills/javascript.svg";
import html5Icon from "../assets/skills/html5.svg";
import css3Icon from "../assets/skills/css3.svg";
import gitIcon from "../assets/skills/git.svg";
import nodejsIcon from "../assets/skills/nodejs.svg";
import mysqlIcon from "../assets/skills/mysql.svg";
import oracleIcon from "../assets/skills/oracle.svg";
import softwareagIcon from "../assets/skills/softwareag.svg";
import tailwindcssIcon from "../assets/skills/tailwindcss.svg";
import quarkusIcon from "../assets/skills/quarkus.svg";
import kafkaIcon from "../assets/skills/kafka.svg";
import nestjsIcon from "../assets/skills/nestjs.svg";
import awsIcon from "../assets/skills/aws.svg";
import tencentcloudIcon from "../assets/skills/tencentcloud.png";

import gallery01 from "../assets/gallery/gallery-01.jpg";
import gallery02 from "../assets/gallery/gallery-02.jpg";
import gallery03 from "../assets/gallery/gallery-03.jpg";
import gallery04 from "../assets/gallery/gallery-04.jpg";
import gallery05 from "../assets/gallery/gallery-05.jpg";
import gallery06 from "../assets/gallery/gallery-06.jpg";
import gallery07 from "../assets/gallery/gallery-07.jpg";
import gallery08 from "../assets/gallery/gallery-08.jpg";
import gallery09 from "../assets/gallery/gallery-09.jpg";
import gallery10 from "../assets/gallery/gallery-10.jpg";
import gallery11 from "../assets/gallery/gallery-11.jpg";
import gallery12 from "../assets/gallery/gallery-12.jpg";
import gallery13 from "../assets/gallery/gallery-13.jpg";
import gallery14 from "../assets/gallery/gallery-14.jpg";

export const profileData = {
  brand: "YAN",
  fullName: "Muhamad Alfian Widjaya",
  shortName: "Alfian Widjaya",
  roles: [
    "Full-Stack Developer.",
    "Java & Angular Developer.",
    "WebMethods Developer.",
    "Software Engineer.",
  ],
  tagline:
    "Experienced Software Engineer specializing in backend systems, microservices, system integration, and full-stack web engineering.",
  about:
    "Experienced Software Engineer & Full-Stack Developer with a strong background in backend development, system integration, and financial transaction systems. Proficient in Java (Spring Boot, Quarkus), Golang, Software AG webMethods, Angular, and ReactJS to build scalable, reliable, and high-performance applications — backed by Apache Kafka event-driven architectures, Oracle & PostgreSQL databases, and AWS to Tencent Cloud migrations.",
  location: "East Jakarta, Indonesia",
  yearsExperience: "4+",
  email: "alfianmuhammad34@gmail.com",
  github: "https://github.com/alfianw",
  linkedin: "https://www.linkedin.com/in/muhamad-alfian-widjaya-487174222/",
  instagram: "https://instagram.com/m_alfianw",
};

export const educationData = [
  {
    id: "edu-gunadarma",
    school: "Universitas Gunadarma",
    year: "Jul 2017 – Sep 2021",
    degree: "Bachelor of Engineering in Industrial Engineering",
    detail: "Systems Design, Process Optimization & Statistical Analysis",
    tag: "Undergraduate",
  },
  {
    id: "edu-metrodata",
    school: "Metrodata Coding Camp",
    year: "Mar 2022 – Oct 2022",
    degree: "Fullstack Developer Bootcamp",
    detail: "Java Spring Boot, RESTful APIs & Web Application Development",
    tag: "Bootcamp",
  },
  {
    id: "edu-dicoding-aws",
    school: "Dicoding Academy",
    year: "Sep 2023",
    degree: "Architecting on AWS & Programming with Kotlin",
    detail: "Cloud Architecture & Modern Application Foundations",
    tag: "Certification",
  },
  {
    id: "edu-dicoding-web",
    school: "Dicoding Academy",
    year: "Aug 2022 – Mar 2023",
    degree: "DevOps Basics, Java & React Web Apps",
    detail: "Java Programming, React Frontend & DevOps Fundamentals",
    tag: "Certification",
  },
];

export const skillsData = [
  { name: "Java", icon: javaIcon, category: "Backend" },
  { name: "Golang", icon: golangIcon, category: "Backend" },
  { name: "Quarkus", icon: quarkusIcon, category: "Backend" },
  { name: "NestJS", icon: nestjsIcon, category: "Backend" },
  { name: "Node.js", icon: nodejsIcon, category: "Backend" },
  { name: "Apache Kafka", icon: kafkaIcon, category: "Architecture" },
  { name: "Software AG webMethods", icon: softwareagIcon, category: "Integration" },
  { name: "Angular", icon: angularIcon, category: "Frontend" },
  { name: "ReactJS", icon: reactIcon, category: "Frontend" },
  { name: "JavaScript", icon: javascriptIcon, category: "Frontend" },
  { name: "Tailwind CSS", icon: tailwindcssIcon, category: "Frontend" },
  { name: "HTML5", icon: html5Icon, category: "Frontend" },
  { name: "CSS3", icon: css3Icon, category: "Frontend" },
  { name: "PostgreSQL", icon: postgresqlIcon, category: "Database" },
  { name: "Oracle", icon: oracleIcon, category: "Database" },
  { name: "MySQL", icon: mysqlIcon, category: "Database" },
  { name: "AWS", icon: awsIcon, category: "Cloud" },
  { name: "Tencent Cloud", icon: tencentcloudIcon, category: "Cloud" },
  { name: "Git", icon: gitIcon, category: "Tools" },
];

export const experiencesData = [
  {
    id: "lawencon-xlsmart",
    role: "Full-Stack Developer",
    company: "PT. Lawencon Internasional",
    project: "PT. XLSMART Telecom Sejahtera Tbk",
    period: "Mar 2026 – Present",
    tag: "Full-Stack & Cloud",
    description:
      "Facilitated and executed application migration from Amazon Web Services (AWS) to Tencent Cloud with minimal downtime and full system integrity. Developed and enhanced full-stack application features using Angular on the frontend and Java Spring Boot with PostgreSQL on the backend, while providing end-to-end technical ownership across SIT, UAT, and production (PROD) deployments.",
    highlights: ["Angular", "Java Spring Boot", "AWS → Tencent Cloud", "PostgreSQL", "SIT / UAT / PROD"],
  },
  {
    id: "codeid-prudential",
    role: "Backend Developer",
    company: "PT. Code Development Indonesia (Code ID)",
    project: "Prudential",
    period: "Nov 2025 – Mar 2026",
    tag: "Microservices & Kafka",
    description:
      "Designed and developed an Agent Management microservices application handling agent status transitions, activity history, and audit trails. Implemented event-driven push and email notifications with Apache Kafka, built backend services using Java Quarkus and PostgreSQL, and collaborated closely with NestJS-based services.",
    highlights: ["Java Quarkus", "Apache Kafka", "NestJS", "PostgreSQL", "Microservices"],
  },
  {
    id: "freelance-putoi",
    role: "Full-Stack Developer",
    company: "Freelance Software Developer",
    project: "PUTOI-TIK – Politeknik Negeri Jakarta",
    period: "Oct 2025 – Nov 2025",
    tag: "Freelance Web",
    description:
      "Developed the official portfolio website and bootcamp registration system (putoi.pnj.ac.id) for the Department of Electrical Engineering, Politeknik Negeri Jakarta. Built backend business logic and REST APIs with Java Spring Boot and PostgreSQL, paired with a responsive ReactJS and Tailwind CSS frontend.",
    highlights: ["Java Spring Boot", "ReactJS", "Tailwind CSS", "PostgreSQL", "putoi.pnj.ac.id"],
  },
  {
    id: "mii-bni",
    role: "Application Developer Jr",
    company: "Mitra Integrasi Informatika",
    project: "Bank Negara Indonesia (BNI)",
    period: "Feb 2023 – Oct 2025",
    tag: "FinTech & Banking",
    description:
      "Contributed to Wonder and Wonder Merchant applications by developing merchant registration features, backend APIs, secure SFTP/FTP file transfers, QRIS payment processing, bookkeeping, and financial reconciliation. Supported SIT/UAT/PROD rollouts, ISO8583 standards, and audited financial transaction flows across EDC, CRM, and ATM systems.",
    highlights: ["Software AG webMethods", "Oracle DB", "Java", "QRIS / ISO8583", "Wonder & EDC"],
  },
  {
    id: "mii-internal",
    role: "Application Developer Jr",
    company: "Mitra Integrasi Informatika",
    project: "Internal Development",
    period: "Nov 2022 – Jan 2023",
    tag: "Full-Stack Delivery",
    description:
      "Built integrated full-stack web applications using Java Spring Boot, Thymeleaf, RESTful APIs, MySQL, HTML, CSS, and JavaScript — delivering reliable server-side services, relational database management, and responsive user-friendly interfaces.",
    highlights: ["Java Spring Boot", "Thymeleaf", "MySQL", "RESTful API"],
  },
];

export const projectsData = [
  {
    slug: "putoi-tik-pnj",
    title: "PUTOI-TIK PNJ",
    category: "Company Profile & Bootcamp",
    image: putoiPnjImage,
    demoUrl: "https://putoi.pnj.ac.id/",
    shortDesc:
      "Official company profile and bootcamp registration platform for PUTOI-TIK Politeknik Negeri Jakarta — built with Java Spring Boot, ReactJS, and PostgreSQL.",
    description:
      "Developed the official institutional company profile and industry-standard training/bootcamp registration system for PUTOI-TIK (Center of Excellence), Department of Electrical Engineering, Politeknik Negeri Jakarta. Engineered end-to-end with Java Spring Boot RESTful APIs and PostgreSQL on the backend, paired with a modern ReactJS frontend supporting program listings, news, gallery, user authentication, and participant registration.",
    tech: ["Java Spring Boot", "ReactJS", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Full-stack bootcamp & competency training registration system with account sign-up and login",
      "Java Spring Boot backend APIs and PostgreSQL database managing courses, services, news, and registrants",
      "Clean, responsive ReactJS institutional profile showcasing training programs, services, instructors, and gallery",
      "Built for students, alumni, and public participants under Politeknik Negeri Jakarta",
    ],
  },
  {
    slug: "kitasku-id",
    title: "KITASKU.ID",
    category: "Company Profile",
    image: kitaskuImage,
    demoUrl: "https://kitasku.id/",
    shortDesc:
      "Full-stack corporate company profile website for KITASKU.ID immigration, licensing, and legal permit services — built with Golang, ReactJS, and PostgreSQL.",
    description:
      "Designed and engineered a modern, full-stack company profile platform for KITASKU.ID covering immigration, business licensing, and legal permit services. Powered by a high-performance Golang REST API backend with PostgreSQL for dynamic content management (services, news, gallery, and process flows) and a refined, multi-language ReactJS frontend with instant WhatsApp consultation.",
    tech: ["Golang", "ReactJS", "PostgreSQL", "REST API"],
    features: [
      "Golang backend API integrated with PostgreSQL database for dynamic news, services, and gallery content",
      "Responsive ReactJS company profile with multi-language support (English & Indonesian)",
      "Structured service catalog, step-by-step permit process, and client gallery sections",
      "Direct WhatsApp consultation CTA and inquiry channels optimized for lead conversion",
    ],
  },
  {
    slug: "fasqindo-mandiri-bersama",
    title: "PT. Fasqindo Mandiri Bersama",
    category: "Company Profile",
    image: fasqindoImage,
    demoUrl: "https://www.fasqindo.com/",
    shortDesc:
      "Full-stack company profile web application for PT. Fasqindo Mandiri Bersama (FMB Formalities) specializing in visa, stay permit, and work permit services in Indonesia.",
    description:
      "Built the official company profile website for PT. Fasqindo Mandiri Bersama (FMB Formalities), serving expatriates and corporate clients with visa, KITAS/stay permit, and work permit formalities across Indonesia. Developed end-to-end using Golang for backend APIs, PostgreSQL for persistent content storage, and ReactJS for a clean, trustworthy corporate presentation.",
    tech: ["Golang", "ReactJS", "PostgreSQL", "REST API"],
    features: [
      "Fast and reliable Golang backend services backed by PostgreSQL relational database",
      "Clean, authoritative ReactJS frontend tailored for corporate & expatriate clients",
      "Comprehensive Services, Process, Gallery, News, and Contact modules",
      "Integrated WhatsApp consultation CTA and floating quick-chat support",
    ],
  },
  {
    slug: "bandar-plastik-indonesia",
    title: "Bandar Plastik Indonesia",
    category: "Business Web",
    image: bandarPlastikImage,
    demoUrl: "https://alfianw.github.io/bandarplastikindonesia.github.io/",
    githubUrl: "https://github.com/alfianw/bandarplastikindonesia.github.io",
    shortDesc:
      "Company profile and digital product showcase built for Bandar Plastik Indonesia with clear product navigation and direct inquiry flow.",
    description:
      "A clean, business-ready web presence designed to showcase plastic packaging product lines, company capabilities, and fast customer ordering channels. Engineered with mobile-first responsiveness and fast loading performance.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    features: [
      "Structured product showcase with clear categorization",
      "Mobile-first responsive layout across desktop and smartphones",
      "Direct contact & inquiry pathways for B2B/B2C buyers",
      "Optimized static asset delivery for instant load times",
    ],
  },
  {
    slug: "ecommerce-product-page",
    title: "E-Commerce Product Page",
    category: "Web App",
    image: ecommerceProductImage,
    demoUrl: "https://alfianw.github.io/ecommerce-product-page-main/",
    githubUrl: "https://github.com/alfianw/ecommerce-product-page-main",
    shortDesc:
      "Interactive sneaker storefront featuring a multi-angle lightbox gallery, live cart drawer, quantity controls, and responsive checkout preview.",
    description:
      "A modern e-commerce product experience focused on fluid shopping interactions. Includes interactive thumbnail switching, full-screen lightbox viewer, dynamic shopping cart state, and clean typographic hierarchy.",
    tech: ["ReactJS", "JavaScript", "CSS3", "Interactive Cart"],
    features: [
      "Multi-image gallery with interactive lightbox modal",
      "Real-time add-to-cart, quantity increment/decrement, and badge counter",
      "Dynamic cart dropdown with item removal and subtotal calculation",
      "Responsive mobile drawer navigation and image carousel",
    ],
  },
  {
    slug: "movie-kuy",
    title: "MovieKuy!",
    category: "Web App",
    image: movieKuyImage,
    demoUrl: "https://alfianw.github.io/MovieKuy/",
    githubUrl: "https://github.com/alfianw/MovieKuy",
    shortDesc:
      "Movie discovery web application enabling users to browse trending films, search titles, and inspect detailed movie information.",
    description:
      "MovieKuy! delivers an engaging cinematic browsing interface powered by RESTful API integration. Users can explore popular releases, filter by search keywords, and view rich film details cleanly.",
    tech: ["ReactJS", "REST API", "JavaScript", "CSS3"],
    features: [
      "Live search functionality for movies and series",
      "Dynamic movie cards with ratings and release metadata",
      "Detailed synopsis and overview modal/view",
      "Adaptive grid layout for seamless viewing on any screen",
    ],
  },
  {
    slug: "space-tourism",
    title: "Space Tourism",
    category: "Interactive UI",
    image: spaceImage,
    demoUrl: "https://alfianw.github.io/SpaceTourism/",
    githubUrl: "https://github.com/alfianw/SpaceTourism",
    shortDesc:
      "Multi-page space exploration showcase featuring destinations, crew profiles, and launch technology with atmospheric visual design.",
    description:
      "An editorial multi-view website celebrating commercial space travel. Built with crisp interactive tabs for planetary destinations, astronaut crew bios, and spacecraft technology stages.",
    tech: ["ReactJS", "JavaScript", "CSS3", "Responsive Design"],
    features: [
      "Interactive destination switcher (Moon, Mars, Europa, Titan)",
      "Crew carousel and launch technology tab transitions",
      "High-contrast editorial dark typography and cosmic backgrounds",
      "Pixel-accurate tablet and mobile breakpoints",
    ],
  },
  {
    slug: "url-shortening",
    title: "URL Shortening App",
    category: "Web App",
    image: urlShorteningImage,
    demoUrl: "https://alfianw.github.io/url-shortening/",
    githubUrl: "https://github.com/alfianw/url-shortening",
    shortDesc:
      "Sleek link shortening landing page and utility with instant copy-to-clipboard, form validation, and saved link history.",
    description:
      "A full landing page and functional URL shortener utility. Features clean inline validation for empty/invalid URLs, instant one-click clipboard copy feedback, and persistent history across refreshes.",
    tech: ["JavaScript", "REST API", "HTML5", "CSS3"],
    features: [
      "Instant URL shortening with input validation states",
      "One-click Copy to Clipboard with active visual feedback",
      "Persistent link history stored in browser storage",
      "Modern SaaS marketing layout with responsive cards",
    ],
  },
  {
    slug: "todo-app",
    title: "Todo App",
    category: "Productivity",
    image: todoImage,
    demoUrl: "https://alfianw.github.io/Todo-App/all",
    githubUrl: "https://github.com/alfianw/Todo-App",
    shortDesc:
      "Minimalist task manager with status filtering (All, Active, Completed), completion toggles, and clean state persistence.",
    description:
      "A streamlined daily task manager designed for focus and speed. Supports creating tasks, checking items off, filtering views by completion state, and clearing completed entries effortlessly.",
    tech: ["ReactJS", "JavaScript", "CSS3", "LocalStorage"],
    features: [
      "Add, complete, and remove tasks seamlessly",
      "Instant filter tabs: All, Active, and Completed",
      "Remaining task counter and Clear Completed action",
      "Clean, distraction-free UI across desktop and mobile",
    ],
  },
  {
    slug: "room-homepage",
    title: "Room Homepage",
    category: "Interactive UI",
    image: roomHomepageImage,
    demoUrl: "https://alfianw.github.io/room-homepage",
    githubUrl: "https://github.com/alfianw/room-homepage",
    shortDesc:
      "Architectural furniture showcase with split-grid hero slider, keyboard/button navigation, and refined minimalist typography.",
    description:
      "An editorial interior design storefront featuring a synchronized image-and-copy hero carousel, asymmetric CSS Grid composition, and crisp minimalist spacing.",
    tech: ["HTML5", "CSS3", "JavaScript", "CSS Grid"],
    features: [
      "Synchronized hero image and editorial content slider",
      "Asymmetric split-screen layout using modern CSS Grid",
      "Smooth mobile overlay navigation menu",
      "Sharp, minimalist visual polish tailored for design brands",
    ],
  },
  {
    slug: "nft-thermos",
    title: "NFT Thermos",
    category: "Interactive UI",
    image: nftImage,
    demoUrl: "https://alfianw.github.io/NFTThermos/",
    githubUrl: "https://github.com/alfianw/NFTThermos",
    shortDesc:
      "Modern Web3/NFT landing page concept showcasing curated digital collectibles with neon-dark aesthetics and bold typography.",
    description:
      "A high-impact digital collectibles landing page featuring vibrant glassmorphic cards, clear value propositions, and sleek dark-mode styling.",
    tech: ["HTML5", "CSS3", "JavaScript", "UI Design"],
    features: [
      "Dark neon Web3 aesthetic with glowing accents",
      "Featured collectible showcase cards",
      "Responsive navigation and call-to-action sections",
      "Smooth hover interactions and clean layout flow",
    ],
  },
  {
    slug: "bayduls",
    title: "BayDuls",
    category: "Business Web",
    image: baydulsImage,
    demoUrl: "https://alfianw.github.io/BayDuls/",
    githubUrl: "https://github.com/alfianw/BayDuls",
    shortDesc:
      "Brand website crafted with expressive layout structure, visual storytelling sections, and responsive cross-device navigation.",
    description:
      "BayDuls presents a cohesive brand identity online with structured feature highlights, custom imagery, and responsive design engineered for smooth browsing.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    features: [
      "Cohesive brand storytelling layout",
      "Responsive sections optimized for mobile and desktop",
      "Fast static frontend architecture",
      "Intuitive user flow and clean section hierarchy",
    ],
  },
  {
    slug: "bookshelf",
    title: "Bookshelf App",
    category: "Productivity",
    image: bookshelfImage,
    demoUrl: "https://alfianw.github.io/bookshelf/",
    githubUrl: "https://github.com/alfianw/bookshelf",
    shortDesc:
      "Personal reading tracker allowing users to catalog books, search titles, and move books between Reading and Finished shelves.",
    description:
      "A practical web app for organizing personal reading lists. Uses browser LocalStorage to persist books, letting readers add new entries, search their library, and toggle read status instantly.",
    tech: ["JavaScript", "HTML5", "CSS3", "LocalStorage"],
    features: [
      "Add, search, and delete books from your personal shelf",
      "Separate shelves for Currently Reading and Finished books",
      "One-click toggle between reading statuses",
      "Automatic persistence via Web Storage API",
    ],
  },
  {
    slug: "email-subscription-page",
    title: "Email Subscription Page",
    category: "Interactive UI",
    image: emailSubscriptionImage,
    demoUrl: "https://alfianw.github.io/emailSubscriptionPage/index.html",
    githubUrl: "https://github.com/alfianw/emailSubscriptionPage",
    shortDesc:
      "High-converting newsletter signup interface with real-time email validation, clean error cues, and confirmation state.",
    description:
      "A polished newsletter subscription component focused on form UX, visual clarity, responsive art direction, and instant confirmation feedback.",
    tech: ["HTML5", "CSS3", "JavaScript", "Form UX"],
    features: [
      "Real-time email format validation with clear visual feedback",
      "Interactive confirmation modal/state after submission",
      "Clean split card layout adapting gracefully to mobile",
      "Accessible labels and keyboard-friendly inputs",
    ],
  },
];

export const galleryItemsData = [
  {
    id: "gal-1",
    title: "XLSMART Collaboration Team",
    image: gallery14,
    position: "center center",
  },
  {
    id: "gal-2",
    title: "BNI Menara Pejompongan",
    image: gallery06,
    position: "center 35%",
  },
  {
    id: "gal-3",
    title: "Developer Team Sprint",
    image: gallery02,
    position: "center center",
  },
  {
    id: "gal-4",
    title: "Office Desk & Architecture Notes",
    image: gallery01,
    position: "center 35%",
  },
  {
    id: "gal-5",
    title: "Team Moment at BNI",
    image: gallery04,
    position: "center 40%",
  },
  {
    id: "gal-6",
    title: "Team Gathering",
    image: gallery05,
    position: "center center",
  },
  {
    id: "gal-7",
    title: "2nd Place Mobile Legends — BNI",
    image: gallery08,
    position: "center 35%",
  },
  {
    id: "gal-8",
    title: "Deep Work Session",
    image: gallery07,
    position: "center 30%",
  },
  {
    id: "gal-9",
    title: "Engineering Workspace",
    image: gallery03,
    position: "center center",
  },
  {
    id: "gal-10",
    title: "Rooftop Mini Soccer — BNI",
    image: gallery12,
    position: "center 45%",
  },
  {
    id: "gal-11",
    title: "Team Lunch Break",
    image: gallery10,
    position: "center center",
  },
  {
    id: "gal-12",
    title: "Team Dinner & BBQ",
    image: gallery11,
    position: "center center",
  },
  {
    id: "gal-13",
    title: "EDC Testing & Office Moment",
    image: gallery13,
    position: "center 30%",
  },
  {
    id: "gal-14",
    title: "Daily Office Check-In",
    image: gallery09,
    position: "center 28%",
  },
];

export const contactItemsData = [
  {
    label: "Email",
    value: "alfianmuhammad34@gmail.com",
    link: "mailto:alfianmuhammad34@gmail.com",
    note: "Preferred for project inquiries",
  },
  {
    label: "LinkedIn",
    value: "Muhamad Alfian Widjaya",
    link: "https://www.linkedin.com/in/muhamad-alfian-widjaya-487174222/",
    note: "Connect with me professionally",
  },
  {
    label: "Instagram",
    value: "@m_alfianw",
    link: "https://instagram.com/m_alfianw",
    note: "Follow for updates and snapshots",
  },
  {
    label: "GitHub",
    value: "github.com/alfianw",
    link: "https://github.com/alfianw",
    note: "Explore my repositories & code",
  },
];

