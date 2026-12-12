export const site = {
  email: "smit81447@gmail.com",
  github: "https://github.com/smit2951k",
  instagram: "https://www.instagram.com/smit_29.51",
  phone: "8200878170",
  linkedin: "https://www.linkedin.com/in/smit-chauhan-812929428/",
  resume: "[RESUME]",
  company: "[COMPANY]",
  role: "[YOUR ROLE]",
  dates: "[START - END]",
  available: "Available for opportunities",
};
export const intro =
  "I’m Chauhan Smit, an IT diploma student and freelance web developer. I build responsive websites for clients and enjoy working with databases and networks. My coursework covers machine learning, mobile app development, operating systems and cybersecurity. Currently interning, with an internship report centred on MultiThreat.";
export const courses = [
  "Machine learning",
  "Mobile app development",
  "Operating systems",
  "Cybersecurity",
];
export const skills = [
  "Threat intelligence",
  "Phishing analysis",
  "ESP32",
  "MQTT",
  "Full-stack web",
  "QR analysis",
  "Machine learning",
  "Mobile apps",
];
export const colors = ["tomato", "lime", "violet", "sky"];
export const projects = [
  {
    slug: "aroma-cafe",
    name: "Aroma Cafe",
    tag: "Cafe website",
    groups: ["Web apps"],
    desc: "A cafe website with an interactive menu, QR table ordering, and online reservations.",
    caps: ["Interactive menu", "QR table ordering", "Table reservations"],
    flow: ["Browse menu", "Order at your table", "Reserve online"],
    stack: "Web app",
    url: "https://aroma-cafeee.vercel.app/",
  },
  {slug:"sangam-furniture",name:"Sangam Furniture",tag:"E-commerce",groups:["Web apps"],desc:"A responsive furniture storefront with product showcases and a clean shopping interface.",caps:["Product showcases","Responsive layout","Storefront design"],flow:["Furniture collection","Product showcase","Storefront"],stack:"React / Tailwind CSS / JavaScript",url:"https://sangam-furniture.vercel.app/"},
  {slug:"probuild",name:"Probuild",tag:"Business website",groups:["Web apps"],desc:"A construction and real estate website presenting services, completed projects and company information.",caps:["Services","Project portfolio","Company information"],flow:["Company profile","Services","Completed projects"],stack:"React / Tailwind CSS / Vercel",url:"https://probuild-beta.vercel.app/"},
  {
    slug: "buzz-animate-web",
    name: "Buzz Animate Web",
    tag: "Interactive 3D",
    groups: ["Web apps"],
    desc: "An interactive 3D WebGL experience built around the Demon Bee.",
    caps: [],
    flow: [],
    stack: "WebGL / Web animation",
    url: "https://buzz-animate-web.vercel.app/",
  },
  {
    slug: "student-erp-system",
    name: "Student ERP System",
    tag: "Coming soon",
    groups: ["Web apps"],
    desc: "A student ERP project focused on organizing academic and administrative information.",
    caps: [],
    flow: [],
    stack: "Student ERP",
  },

];
export function destination(value: string, email = false) {
  return value.startsWith("[") ? undefined : email ? "mailto:" + value : value;
}
export const liveProfile = {
  role: "IT Diploma student & freelance web developer",
  education: "Diploma in Information Technology",
  languages: "English, Hindi",
  bio: "I am Chauhan Smit, an IT student and freelance web developer. I got into coding because I wanted to understand how websites work. I still enjoy taking an idea from a sketch to something people can use.",
  skills: [
    { name: "HTML5", level: 90 },
    { name: "CSS3", level: 85 },
    { name: "JavaScript", level: 80 },
    { name: "Python", level: 75 },
    { name: "Java", level: 70 },
    { name: "React", level: 75 },
    { name: "Node.js", level: 65 },
    { name: "Git", level: 70 },
    { name: "SQL", level: 60 },
  ],
  tools: ["GitHub", "Figma", "Docker", "VS Code", "Linux", "AWS", "npm", "Firebase"],
  featured: ["sangam-furniture", "probuild", "aroma-cafe"],
};

export function projectScreenshot(project: (typeof projects)[number]) {
  return project.url ? "/project-previews/" + project.slug + ".jpg" : undefined;
}







