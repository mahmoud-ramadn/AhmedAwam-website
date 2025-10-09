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
import enbthath from "@/assets/images/project/en1.png"
import enbthathtwo from "@/assets/images/project/en2.png"
import enbthaththree from "@/assets/images/project/en3.png"
import enbthathfour  from "@/assets/images/project/en4.png"

import deg from "@/assets/images/project/deg1.png"
import degtwo from "@/assets/images/project/deg2.png"
import degthree from "@/assets/images/project/deg3.png"
import degfour from "@/assets/images/project/deg4.png"
import degfive from "@/assets/images/project/deg5.png"
import degsix from "@/assets/images/project/deg6.png"
import degseven from "@/assets/images/project/deg7.png"
import degeight from "@/assets/images/project/deg8.png"
import degnine from "@/assets/images/project/deg9.png"
import wat from "@/assets/images/project/wat1.png"
import watwwo from "@/assets/images/project/wat2.png"
import watthree from "@/assets/images/project/wat3.png"
import watfour from "@/assets/images/project/wat4.png"
import watfive from "@/assets/images/project/wat5.png"
import watsix from "@/assets/images/project/wat6.png"
import watseven from "@/assets/images/project/wat7.png"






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
  {
    src: enbthath,
    alt: "Dashboard Analytics",
    website: "",
  },
  {
    src: enbthathtwo,
    alt: "Dashboard Analytics",
    website: "",
  },
  {
    src: enbthaththree,
    alt: "Dashboard Analytics",
    website: "",
  },
  {
    src: enbthathfour,
    alt: "Dashboard Analytics",
    website: "",
  },
  {
    src: deg,
    alt: "Dashboard Analytics",
    website: "",
  },
  {
    src: degtwo,
    alt: "Dashboard Analytics",
    website: "",
  },
  {
    src: degthree,
    alt: "Dashboard Analytics",
    website: "",
  },
    {
      src: degfour,
      alt: "Dashboard Analytics",
      website: "",
    },
    {
      src: degfive,
      alt: "Dashboard Analytics",
      website: "",
    },
    {
      src: degsix,
      alt: "Dashboard Analytics",
      website: "",
    },
    
    {
      src: degseven,
      alt: "Dashboard Analytics",
      website: "",
    },
    {
      src: degeight,
      alt: "Dashboard Analytics",
      website: "",
    },
    {
      src: degnine,
      alt: "Dashboard Analytics",
      website: "",
    },

    {
      src: wat,
      alt: "Dashboard Analytics",
      website: "",
    },
    {
      src: watwwo,
      alt: "Dashboard Analytics",
      website: "",
    },
    {
      src: watthree,
      alt: "Dashboard Analytics",
      website: "",
    },
  
    {
      src: watfour,
      alt: "Dashboard Analytics",
      website: "",
    },
    {
      src: watfive,
      alt: "Dashboard Analytics",
      website: "",
    },
    {
      src: watsix,
      alt: "Dashboard Analytics",
      website: "",
    },
    
    {
      src: watseven,
      alt: "Dashboard Analytics",
      website: "",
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
          openedImageHeight="max-h-[500px]"
          openedImageBorderRadius="30px"
          overlayBlurColor="rgba(0,0,0,0.5)"
          grayscale={false}
        />
      </div>
    </div>
  )
}