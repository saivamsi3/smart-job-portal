import { Mail, MapPin, Phone } from "lucide-react";

export type ResumeExperience = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export type ResumeEducation = {
  degree: string;
  school: string;
  period: string;
};

export type ResumeData = {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string[];
  experience: ResumeExperience[];
  education: ResumeEducation[];
};

const defaultData: ResumeData = {
  name: "Jane Doe",
  title: "Frontend Developer",
  email: "jane.doe@example.com",
  phone: "+91 98765 43210",
  location: "Bengaluru, India",
  summary:
    "Frontend developer with 4+ years of experience building responsive web applications with React and Next.js. Passionate about clean code, performance, and great user experiences.",
  skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
  experience: [
    {
      role: "Senior Frontend Developer",
      company: "TechNova Solutions",
      period: "2023 – Present",
      points: [
        "Led migration of the company dashboard from legacy code to Next.js and TypeScript.",
        "Improved page load times by 40% through code splitting and image optimization.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "PixelWorks Studio",
      period: "2020 – 2023",
      points: [
        "Built and maintained customer-facing web apps for 15+ clients.",
        "Introduced reusable component library that cut development time by 30%.",
      ],
    },
  ],
  education: [
    {
      degree: "B.Tech in Computer Science",
      school: "Example University",
      period: "2016 – 2020",
    },
  ],
};

export function ResumeSheet({ data }: { data?: Partial<ResumeData> }) {
  const resume: ResumeData = { ...defaultData, ...data };

  return (
    <div className="resume-sheet mx-auto w-full max-w-[820px] rounded-2xl bg-white text-slate-900 shadow-xl">
      {/* Header */}
      <header className="border-b border-slate-200 bg-slate-50 px-8 py-8">
        <h1 className="text-3xl font-bold text-slate-900">{resume.name}</h1>
        <p className="mt-1 text-base font-medium text-blue-600">{resume.title}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
          {resume.email ? (
            <span className="inline-flex items-center gap-1.5">
              <Mail size={14} /> {resume.email}
            </span>
          ) : null}
          {resume.phone ? (
            <span className="inline-flex items-center gap-1.5">
              <Phone size={14} /> {resume.phone}
            </span>
          ) : null}
          {resume.location ? (
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} /> {resume.location}
            </span>
          ) : null}
        </div>
      </header>

      <div className="grid gap-8 px-8 py-8 md:grid-cols-[1fr_240px]">
        {/* Main column */}
        <div className="space-y-7">
          {resume.summary ? (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
                Profile
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {resume.summary}
              </p>
            </section>
          ) : null}

          {resume.experience.length > 0 ? (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
                Experience
              </h2>
              <div className="mt-3 space-y-5">
                {resume.experience.map((exp) => (
                  <div key={`${exp.role}-${exp.company}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <h3 className="font-semibold text-slate-900">{exp.role}</h3>
                      <span className="text-xs text-slate-500">{exp.period}</span>
                    </div>
                    <p className="text-sm font-medium text-blue-600">{exp.company}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                      {exp.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        {/* Side column */}
        <div className="space-y-7">
          {resume.skills.length > 0 ? (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
                Skills
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {resume.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          ) : null}

          {resume.education.length > 0 ? (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
                Education
              </h2>
              <div className="mt-3 space-y-4">
                {resume.education.map((edu) => (
                  <div key={`${edu.degree}-${edu.school}`}>
                    <h3 className="text-sm font-semibold text-slate-900">{edu.degree}</h3>
                    <p className="text-sm text-slate-600">{edu.school}</p>
                    <p className="text-xs text-slate-500">{edu.period}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
