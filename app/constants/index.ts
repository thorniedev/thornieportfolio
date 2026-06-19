export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Next.js with TypeScript",
    icon: "/tech/nextjs.svg",
  },
  {
    title: "Spring Boot & REST API",
    icon: "/tech/spring.png",
  },
  {
    title: "PostgreSQL & MongoDB",
    icon: "/tech/postgres.png",
  },
  {
    title: "CI/CD with Docker",
    icon: "/tech/docker.png",
  },
];

const technologies = [
  {
    name: "JavaScript",
    icon: "/tech/javascript.webp",
  },
  {
    name: "TypeScript",
    icon: "/tech/typescript.webp",
  },
  {
    name: "Next.js",
    icon: "/tech/nextjs.svg",
  },
  {
    name: "Spring Boot",
    icon: "/tech/spring.png",
  },
  {
    name: "PostgreSQL",
    icon: "/tech/postgres.png",
  },
  {
    name: "Docker",
    icon: "/tech/docker.png",
  },
  {
    name: "Git",
    icon: "/tech/git.webp",
  },
  {
    name: "GitHub",
    icon: "/tech/github.webp",
  },
  {
    name: "AWS",
    icon: "/tech/aws.png",
  },
  {
    name: "Java",
    icon: "/tech/java.png",
  },
  {
    name: "Nginx",
    icon: "/tech/nginx.png",
  },
  {
    name: "Vercel",
    icon: "/tech/vercel.svg",
  },
];

const experiences = [
  {
    title: "IT Support",
    company_name: "Pannasastra International School",
    icon: "/company/avm.webp", // replace with your actual logo/icon if available
    iconBg: "#4B5563",
    date: "2023 - 2025",
    points: [
      "Provided technical support and maintained network systems for staff and classrooms.",
      "Assisted in server maintenance, data backup, and hardware/software troubleshooting.",
      "Supported users with desktop and network issues to keep operations running smoothly.",
      "Handled hardware and software issues while collaborating with the IT team.",
    ],
  },
];

const testimonials = [
  {
    id: 1,
    testimonial:
      "Behance is a social media platform owned by Adobe whose main focus is to showcase and discover creative work.",
    name: "Behance",
    image: "/socialmedia/behance.svg",
    link: "https://www.youtube.com",
  },
  {
    id: 2,
    testimonial:
      "LinkedIn is a business and employment-focused social media platform that works through websites and mobile apps.",
    name: "LinkedIn",
    image: "/socialmedia/Facebook_icon.svg",
    link: "https://www.facebook.com/share/19VSBE8rGQ/?mibextid=wwXIfr",
  },
  {
    id: 3,
    testimonial:
      "Dribbble is a self-promotion and social networking platform for digital designers and creatives. It serves as a design portfolio.",
    name: "Dribbble",
    image: "/socialmedia/dribble.svg",
    link: "https://www.facebook.com/share/19VSBE8rGQ/?mibextid=wwXIfr",
  },
  {
    id: 4,
    testimonial:
      "Also do check out my UI/UX Portfolio where I have shared by design studies.",
    name: "Portfolio",
    image: "/socialmedia/portfolio.svg",
    link: "https://www.facebook.com/share/19VSBE8rGQ/?mibextid=wwXIfr",
  },
  {
    id: 5,
    testimonial:
      "Also do check out my Github Profile where I have shared all my codes from basic to advanced.",
    name: "GitHub",
    image: "/tech/github.webp",
    link: "https://github.com/ThornieDev",
  },
];

const projects: {
  name: string;
  description: string;
  tags: {
    name: string;
    color: string;
  }[];
  image: string;
  source_code_link?: string;
  deploy_link: string;
  platform: "Netlify" | "Vercel" | "Figma" | "Wordpress" | "Web";
}[] = [
  {
    name: "iCheck System",
    description:
      "The iCheck System is an innovative digital solution designed to replace traditional paper-based attendance methods. Using QR code technology, it makes attendance faster, smarter, and more efficient for both students and teachers.",
    tags: [
      {
        name: "qr-code",
        color: "blue-text-gradient",
      },
      {
        name: "attendance",
        color: "green-text-gradient",
      },
      {
        name: "education",
        color: "purple-text-gradient",
      },
    ],
    image: "/projectimg/icheck.png",
    source_code_link: "https://github.com/ThornieDev/icheck",
    platform: "Web",
    deploy_link: "https://example.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
