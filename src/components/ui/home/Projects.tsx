import Elsoltan from "@/assets/images/project/SOLTAN.png";
import honey from "@/assets/images/project/hony.png";
import Delivery from "@/assets/images/project/Reto.png";
import Diatatan from "@/assets/images/project/Ebtsam.png";
import Restrant from "@/assets/images/project/star.png";
import Restranttwo from "@/assets/images/project/barabr.png";
import OnFire from "@/assets/images/project/onfire.png";
import car from "@/assets/images/project/innova.png";
import hotchooclic from "@/assets/images/project/hotchooclet.png";
import Tawsela from "@/assets/images/project/tawsela.png";
import leoRard from "@/assets/images/project/leor.png";
import NeXt from "@/assets/images/project/sofa.png";



import UITitle from "../ui-title";
import DomeGallery from "@/components/DomeGallery";





const projectImages = [
  {
    src: honey,
    alt: "Portfolio Website",
    website: "https://www.behance.net/gallery/234353021/Honey-socialmedia-campaign",
  },
  {
    src: Delivery,
    alt: "Scooby Doo App",
    website: "https://www.behance.net/gallery/223345931/Delivery-company-design/modules/1275502367",
  },
  {
    src: Diatatan,
    alt: "Task Management App",
    website: "https://www.behance.net/gallery/223345873/Product-design/modules/1275502065",
  },
  {
    src: Restrant,
    alt: "E-commerce Platform",
    website: "https://www.behance.net/gallery/220898235/Meat-shop-Design/modules/1260057351",
  },
  {
    src: Restranttwo,
    alt: "Dashboard Analytics",
    website: "https://www.behance.net/gallery/220898005/Restaurant",
  },
  {
    src: OnFire,
    alt: "Dashboard Analytics",
    website: "https://www.behance.net/gallery/216769761/Burger-campaign",
  },
  {
    src: car,
    alt: "Dashboard Analytics",
    website: "https://www.behance.net/gallery/219012631/Car-Advertising",
  },
  {
    src: Elsoltan,
    alt: "Dashboard Analytics",
    website: "https://www.behance.net/gallery/220372701/Ramadan-food-design",
  },
  {
    src: hotchooclic,
    alt: "Dashboard Analytics",
    website: "https://www.behance.net/gallery/210051803/Hot-chocolate-review",
  },
  {
    src: Tawsela,
    alt: "Dashboard Analytics",
    website: "https://www.behance.net/gallery/189491945/Design",
  },
  {
    src: leoRard,
    alt: "Dashboard Analytics",
    website: "https://www.behance.net/gallery/216046001/Delivery-campaign",
  },
  {
    src: NeXt,
    alt: "Dashboard Analytics",
    website: "https://www.behance.net/gallery/212995811/Market-campaign",
  },
]

export default function Projects() {
  return (
    <div className=" md:my-20  my-10  md:p-0">
      <UITitle title="My" href="Projects" />
      <div className="  flex  justify-center  lg:h-[90vh] md:h-[700px] h-[70vh]  rounded-full overflow-hidden ">
        <DomeGallery
          images={projectImages}
          segments={22}
          minRadius={400}
          openedImageWidth="max-w-[500px]"
          openedImageHeight=" max-h-[500px]"
          openedImageBorderRadius="30px"
          overlayBlurColor="rgba(0,0,0,0.5)"
          grayscale={false}
        />
      </div>
    </div>
  )
}