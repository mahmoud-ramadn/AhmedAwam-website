import { cn } from "@/lib/utils"

import AwamImag from "@/assets/images/awam.jpg"
import ProfileCard from "@/components/ProfileCard"

type Props = {
  className?: string
}
export default function Hero({ className }: Props) {
  const handleContactClick = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  return (
    <div className={cn("text", className)}>
      <ProfileCard
        name=""
        title=""
        handle="Mahmoud Ramadan"
        status="Online"
        contactText="Contact Me"
        avatarUrl={AwamImag}
        showUserInfo={true}
        enableTilt={true}
        enableMobileTilt={false}
        onContactClick={handleContactClick}
      />
    </div>
  )
}
