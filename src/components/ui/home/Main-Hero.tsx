import ScrollDownArrow from "@/components/ui/ScrollDownArrow"
import Hero from "@/components/ui/home/hero"

import TextType from "@/components/TextType"

export default function MainHero() {
  return (
    <div className="  relative">
      <div className=" container  mx-auto w-full flex md:flex-row flex-col items-center gap-10  justify-around">
        <Hero className=" md:basis-1/2   px-10     basis-1 flex items-center  " />
        <TextType
          text={[
            "Hi, I'm Ahmed Awam ",
            "A Graphic designer , Advertising",
            "Retoucher , logo designer",
          ]}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor={true}
          className="  md:basis-1/2 basis-1 text-center md:text-7xl     text-2xl"
          cursorCharacter="|"
        />
      </div>
      <ScrollDownArrow targetSelector="#skills" />
    </div>
  )
}
