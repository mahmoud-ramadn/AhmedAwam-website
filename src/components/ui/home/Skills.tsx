// Import additional icons for TanStack representation
import { Film, Grid3x3, Image, Layout, Palette, Pen, Sparkles, Type } from "lucide-react"

import {
  SiAdobeaftereffects,
  SiAdobeillustrator,
  SiAdobeindesign,
  SiAdobelightroom,
  SiAdobephotoshop,
  SiAdobepremierepro,
  SiAdobexd,
  SiBehance,
  SiBlender,
  SiCanva,
  SiCoreldraw,
  SiDribbble,
  SiFigma,
  SiFramer,
  SiInvision,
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
    node: <SiAdobexd className="text-[#FF61F6]" />,
    title: "Adobe XD",
    href: "https://www.adobe.com/products/xd.html",
  },
  {
    node: <SiAdobeaftereffects className="text-[#9999FF]" />,
    title: "After Effects",
    href: "https://www.adobe.com/products/aftereffects.html",
  },
  {
    node: <SiAdobepremierepro className="text-[#9999FF]" />,
    title: "Premiere Pro",
    href: "https://www.adobe.com/products/premiere.html",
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
    node: <SiInvision className="text-[#FF3366]" />,
    title: "InVision",
    href: "https://www.invisionapp.com",
  },
  {
    node: <SiFramer className="text-[#0055FF]" />,
    title: "Framer",
    href: "https://www.framer.com",
  },

  {
    node: <SiCanva className="text-[#00C4CC]" />,
    title: "Canva",
    href: "https://www.canva.com",
  },
  {
    node: <SiBlender className="text-[#F5792A]" />,
    title: "Blender",
    href: "https://www.blender.org",
  },
  {
    node: <SiCoreldraw className="text-[#00A900]" />,
    title: "CorelDRAW",
    href: "https://www.coreldraw.com",
  },

  {
    node: <Palette className="text-[#FF6B9D]" />,
    title: "Color Theory",
    href: "#",
  },
  {
    node: <Type className="text-[#4ECDC4]" />,
    title: "Typography",
    href: "#",
  },
  {
    node: <Layout className="text-[#95E1D3]" />,
    title: "Layout Design",
    href: "#",
  },
  {
    node: <Pen className="text-[#FFE66D]" />,
    title: "Illustration",
    href: "#",
  },
  {
    node: <Image className="text-[#A8E6CF]" />,
    title: "Image Editing",
    href: "#",
  },
  {
    node: <Film className="text-[#FF8B94]" />,
    title: "Motion Graphics",
    href: "#",
  },
  {
    node: <Grid3x3 className="text-[#C7CEEA]" />,
    title: "Grid Systems",
    href: "#",
  },
  {
    node: <Sparkles className="text-[#FFDAC1]" />,
    title: "Branding",
    href: "#",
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
  {
    node: <SiSlack className="text-[#4A154B]" />,
    title: "Slack",
    href: "https://slack.com",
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
