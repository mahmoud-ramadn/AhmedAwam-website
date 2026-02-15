// Import additional icons for TanStack representation

import {
  SiAdobeillustrator,
  SiAdobeindesign,
  SiAdobelightroom,
  SiAdobephotoshop,
  SiAdobepremierepro,
  SiBehance,
  SiCanva,
  SiCoreldraw,
  SiDribbble,
  SiFigma,

  SiNotion,
  SiSketch,
  SiSlack,
  SiTrello,
} from "react-icons/si"

import LogoLoop from "@/components/LogoLoop"

import UITitle from "../ui-title"

const techLogos = [
  {
    node: <SiAdobephotoshop className="text-[#31A8FF]" />,
    title: "Photoshop",
    href: "https://www.adobe.com/products/photoshop.html",
  },
  {
    node: <SiAdobeillustrator className="text-[#FF9A00]" />,
    title: "Illustrator",
    href: "https://www.adobe.com/products/illustrator.html",
  },
  {
    node: <SiAdobeindesign className="text-[#FF3366]" />,
    title: "InDesign",
    href: "https://www.adobe.com/products/indesign.html",
  },
  {
    node: <SiAdobelightroom className="text-[#31A8FF]" />,
    title: "Lightroom",
    href: "https://www.adobe.com/products/photoshop-lightroom.html",
  },
  {
    node: <SiFigma className="text-[#F24E1E]" />,
    title: "Figma",
    href: "https://www.figma.com",
  },
  {
    node: <SiSketch className="text-[#F7B500]" />,
    title: "Sketch",
    href: "https://www.sketch.com",
  },
  {
    node: <SiBehance className="text-[#1769FF]" />,
    title: "Behance",
    href: "https://www.behance.net",
  },
  {
    node: <SiDribbble className="text-[#EA4C89]" />,
    title: "Dribbble",
    href: "https://dribbble.com",
  },
  {
    node: <SiNotion className="text-white" />,
    title: "Notion",
    href: "https://www.notion.so",
  },
  {
    node: <SiTrello className="text-[#0052CC]" />,
    title: "Trello",
    href: "https://trello.com",
  },
]

export default function Skills() {
  return (
    <div id="skills" className=" container my-20">
      <UITitle title="Skills" href=" Expertise" />

      <LogoLoop
        logos={techLogos}
        speed={120}
        direction="left"
        logoHeight={60}
        gap={40}
        pauseOnHover
        className="text-white"
        scaleOnHover
        fadeOut
        fadeOutColor="blue"
        ariaLabel="Technology skills and tools"
      />
    </div>
  )
}
