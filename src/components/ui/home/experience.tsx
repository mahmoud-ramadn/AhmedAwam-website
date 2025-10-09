import BounceCards from "@/components/BounceCards"
import type { ExperienceData } from "@/components/BounceCards"

import UITitle from "../ui-title"

const experienceData: ExperienceData[] = [
  {
    id: "freelance-graphic-designer",
    title: "Freelance Graphic Designer",
    company: "Self-Employed",
    period: "2022 - Present",
    description:
      "Worked with diverse clients to create impactful visual identities, social media content, and marketing materials. Specialized in branding, layout design, and visual storytelling that aligns with each client's vision.",
    skills: ["Adobe Photoshop", "Illustrator", "Lightroom", "Canva", "Branding", "Logo Design"],
    backgroundColor: "#172554",
  },
  {
    id: "graphic-intern",
    title: "Graphic Design Intern",
    company: "Digital Solutions Co.",
    period: "2022 - 6 months",
    description:
      "Assisted senior designers in creating promotional visuals, learned print and digital design standards, and participated in brainstorming sessions for advertising campaigns.",
    skills: ["Poster Design", "Typography", "Color Theory", "Layout Design", "Team Collaboration"],
    backgroundColor: "#0f172a",
  },
  {
    id: "graphic-designer",
    title: "Graphic Design Specialist",
    company: "Azzrk - أزرق",
    period: "Apr 2025 - Present · 7 months",
    description:
      "Created creative visuals, branding materials, and social media campaigns. Collaborated closely with marketing and content teams to ensure consistency across all design assets. Enhanced brand identity through innovative visual concepts and motion graphics.",
    skills: ["Photoshop", "Illustrator", "InDesign", "Adobe XD", "After Effects", "Premiere Pro", "Lightroom", "Figma"],
    backgroundColor: "#065f46",
  },
  {
    id: "cnc-designer",
    title: "CNC Designer & Programmer",
    company: "Precision Manufacturing Co.",
    period: "2020 - 2021",
    description:
      "Designed and prepared CNC cutting files for signage and furniture production. Created detailed design layouts, optimized cutting paths, and ensured precision in final outputs.",
    skills: ["AutoCAD", "ArtCam", "CorelDRAW", "CNC Programming", "G-Code", "3D Design"],
    backgroundColor: "#374151",
  },
  {
    id: "open-source",
    title: "Creative Community Contributor",
    company: "Design Platforms & Projects",
    period: "2021 - Present",
    description:
      "Contributed to online design communities by sharing templates, mockups, and creative resources. Participated in design challenges and collaborated with global designers.",
    skills: ["Behance", "Dribbble", "Creative Collaboration", "Design Sharing", "Networking"],
    backgroundColor: "#134e4a",
  },
]

const transformStyles = [
  "rotate(5deg) translate(-150px)",
  "rotate(0deg) translate(-70px)",
  "rotate(-5deg)",
  "rotate(5deg) translate(70px)",
  "rotate(-5deg) translate(150px)",
]

export default function Experience() {
  return (
    <section className="container flex items-center justify-center flex-col py-16">
      <UITitle title="My" href="Experience" />
      <div className="flex items-center justify-center mt-8">
        <BounceCards
          className="custom-bounceCards"
          experiences={experienceData}
          containerWidth={800}
          containerHeight={300}
          animationDelay={1}
          animationStagger={0.08}
          easeType="elastic.out(1, 0.5)"
          transformStyles={transformStyles}
          enableHover={true}
        />
      </div>

      {/* Experience Legend */}
      <div className="mt-12 max-w-4xl mx-auto text-center">
        <p className="text-gray-400 text-sm mb-4">
          Hover over the cards to explore my professional journey and creative expertise.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-xs">
          {experienceData.map((exp) => (
            <div key={exp.id} className="text-center">
              <div className="w-4 h-4 rounded-full mx-auto mb-2" style={{ backgroundColor: exp.backgroundColor }} />
              <span className="text-gray-300">{exp.company}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
