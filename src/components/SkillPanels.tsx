import { SiReact, SiNextdotjs, SiJavascript, SiTailwindcss, SiHtml5, SiCss, SiPython, SiNodedotjs, SiMysql } from "@icons-pack/react-simple-icons";
import { Code2, Server, Coffee } from "lucide-react";
import "./skill-panels.css";

const groups = [
  {
    title: "Frontend Engineering",
    label: "Primary specialty",
    icon: Code2,
    description: "I build responsive storefronts and interactive web interfaces with reusable components and accessible markup.",
    skills: [
      ["React", SiReact, "Reusable components and interactive interfaces."],
      ["Next.js", SiNextdotjs, "App Router, project pages, and optimized images."],
      ["JavaScript", SiJavascript, "Interface behavior and browser APIs."],
      ["Tailwind CSS", SiTailwindcss, "Responsive layouts and reusable styles."],
      ["HTML5", SiHtml5, "Semantic page structure and accessible forms."],
      ["CSS3", SiCss, "Grid, Flexbox, and responsive styling."],
    ] as const,
  },
  {
    title: "Backend & Database",
    label: "Data & logic",
    icon: Server,
    description: "I work with server-side JavaScript, Python, and SQL for application logic and structured data.",
    skills: [
      ["Python", SiPython, "Scripting and programming fundamentals."],
      ["Node.js", SiNodedotjs, "Server-side JavaScript and API routes."],
      ["SQL", SiMysql, "Relational data and queries."],
      ["Java", Coffee, "Object-oriented programming fundamentals."],
    ] as const,
  },
];

export function SkillPanels() {
  return (
    <section className="skill-section" id="skills" aria-labelledby="vskills">
      <h2 id="vskills">Skills</h2>
      <div className="skill-panels">
        {groups.map(({ title, label, icon: Icon, description, skills }) => (
          <article className="skill-panel" key={title}>
            <div className="skill-panel-header">
              <Icon aria-hidden="true" />
              <div><small>{label}</small><h3>{title}</h3></div>
              <small className="skill-count">{String(skills.length).padStart(2, "0")} skills</small>
            </div>
            <p>{description}</p>
            <ul className="skill-list">
              {skills.map(([name, BrandIcon, summary], index) => {
                return <li key={name}>
                  <div><span className={"skill-symbol skill-symbol-" + index} aria-hidden="true"><BrandIcon size={18} /></span><strong>{name}</strong></div>
                  <p>{summary}</p>
                </li>;
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

