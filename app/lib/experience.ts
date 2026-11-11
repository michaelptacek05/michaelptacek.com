interface ExperienceGroup {
    title: string;
    points: string[];
}

interface Experience {
    company: string;
    role: string;
    type?: string;
    period: string;
    location?: string;
    groups: ExperienceGroup[];
    stack: string[];
    cvPoints: string[];
}

export const EXPERIENCES: Experience[] = [
    {
        company: "Etnetera Core",
        role: "Frontend Developer",
        type: "Freelance",
        period: "Sep 2026 - Present",
        location: "Prague, Czechia · On-site",
        groups: [
            {
                title: "Frontend Development & React",
                points: [
                    "Developing and implementing new features for the ROSSMANN project using React and a content management platform.",
                    "Building, updating, and maintaining reusable UI components to ensure a consistent and scalable user interface.",
                    "Integrating new functionality into existing systems while maintaining clean, efficient, and maintainable code.",
                ],
            },
            {
                title: "Content Management & Project Maintenance",
                points: [
                    "Developing and extending website functionality through a content management system.",
                    "Maintaining and improving existing features, resolving bugs, and ensuring long-term application stability.",
                    "Continuously enhancing usability, performance, and overall user experience.",
                ],
            },
            {
                title: "Security & Code Quality",
                points: [
                    "Maintaining application security through regular updates, dependency management, and security improvements.",
                    "Refactoring and optimizing existing code to improve reliability, maintainability, and performance.",
                ],
            },
        ],
        cvPoints: [
            "Developing React features for the ROSSMANN project using a content management platform and building reusable UI components.",
            "Extending CMS functionality, integrating features, fixing bugs, and improving usability, performance, and application stability.",
            "Maintaining security through updates and dependency management; refactoring code for reliability and maintainability.",
        ],
        stack: ["React", "CMS"],
    },
    {
        company: "Freelance",
        role: "Freelance Web Developer",
        type: "Freelance",
        period: "Apr 2024 - Present",
        groups: [
            {
                title: "Full-Stack Web Development",
                points: [
                    "Building modern, scalable web applications and blazing-fast websites from scratch using Next.js and Astro.",
                    "Handling the entire development cycle, from frontend dynamics to backend integrations and deployment.",
                ],
            },
            {
                title: "Technical SEO & Performance",
                points: [
                    "Optimizing websites for maximum loading speed and top Core Web Vitals scores.",
                    "Implementing semantic HTML, accessibility standards, and advanced technical SEO to ensure optimal search engine visibility.",
                ],
            },
            {
                title: "UX/UI Design",
                points: [
                    "Designing intuitive user interfaces and complete experiences from initial wireframes to high-fidelity interactive prototypes in Figma.",
                    "Focusing on user-centric design, responsive layouts, and maximizing conversion rates.",
                ],
            },
            {
                title: "Server Management & Hosting",
                points: [
                    "Operating and maintaining Virtual Private Servers (VPS) to provide secure, reliable hosting solutions for clients.",
                    "Handling server configuration, ongoing maintenance, domain management, and seamless application deployments.",
                ],
            },
            {
                title: "Project Delivery",
                points: [
                    "Managing the entire lifecycle of freelance projects independently from concept to launch.",
                    "Translating clients' business requirements into functional, maintainable technical solutions and providing continuous support.",
                ],
            },
        ],
        cvPoints: [
            "Building Next.js and Astro applications from Figma wireframes and interactive prototypes through frontend and backend integrations to deployment.",
            "Optimizing loading speed, Core Web Vitals, technical SEO, accessibility, responsive layouts, and conversion rates.",
            "Managing VPS hosting, server configuration, domains, and deployments, with full project delivery from concept to launch and ongoing client support.",
        ],
        stack: ["Next.js", "Astro.js", "Node.js", "PostgreSQL", "Docker", "Tailwind", "Figma", "VPS"],
    },
    {
        company: "MagicWare",
        role: "Frontend Developer / UI/UX Designer",
        type: "Freelance",
        period: "Sep 2024 - Oct 2026",
        location: "Prague, Czechia · Hybrid",
        groups: [
            {
                title: "Frontend Development & React",
                points: [
                    "Enhancing existing systems by developing new features and building new pages using React.",
                    "Integrating frontend applications with APIs and working within a .NET CMS environment.",
                    "Creating modern websites with dynamic elements, optimizing for SEO, and actively solving complex technical challenges (e.g., within comprehensive reservation systems).",
                ],
            },
            {
                title: "Legacy Support & Helpdesk",
                points: [
                    "Providing ongoing technical support, troubleshooting, and continuous improvement for older web platforms.",
                    "Fixing bugs and optimizing code using HTML, SCSS, and jQuery, alongside managing and configuring CMS objects.",
                ],
            },
            {
                title: "UX/UI Design & Prototyping",
                points: [
                    "Designing wireframes and interactive prototypes using Figma and Adobe XD for new systems and features.",
                    "Analyzing and modernizing legacy platforms to enhance user-friendliness, including conducting usability testing for web applications to ensure an optimal user experience.",
                ],
            },
            {
                title: "Graphic & Visual Design",
                points: [
                    "Creating a wide range of digital and print materials, including brochures, flyers, certificates, logos, business cards, and product mockups.",
                    "Proficient in utilizing the Adobe Creative Suite (InDesign, Illustrator, Photoshop) to deliver high-quality visual assets.",
                ],
            },
        ],
        cvPoints: [
            "Developing React features and pages, integrating APIs in a .NET CMS environment, and improving reservation systems and technical SEO.",
            "Supporting legacy platforms, fixing bugs, and optimizing HTML, SCSS, jQuery, and CMS objects.",
            "Designing wireframes and prototypes in Figma and Adobe XD, conducting usability testing, and creating digital and print assets in Adobe Creative Suite.",
        ],
        stack: ["React", "JavaScript", "HTML", "SCSS", "jQuery", ".NET CMS", "Figma", "Adobe XD", "Adobe Suite"],
    },
    {
        company: "MagicWare",
        role: "Internship",
        period: "May 2023",
        groups: [],
        cvPoints: [],
        stack: [],
    },
];
