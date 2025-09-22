// NetworkItem All Data
import NetworkImage from "../assets/Images/Enablers02.png";
import ImagesEdu2 from "../assets/Images/Enablers13.png";
// Mission data img
import bag from "../assets/Images/bag.png";
//Image EDUC all img
import ImagesEdu from "../assets/Images/Enablers11.webp";
//information all img
import backgourndImage04 from "../assets/Images/background04.webp";
import backgourndImage05 from "../assets/Images/background05.webp";
import backgourndImage06 from "../assets/Images/background06.webp";
import backgourndImage01 from "../assets/Images/background01.webp";
import backgourndImage02 from "../assets/Images/background02.webp";
import backgourndImage03 from "../assets/Images/background03.webp";
import robuster from "../assets/Images/robuster.png";
//service image
import userIcon from "../assets/Images/userIcon.png";
import coperateIcon from "../assets/Images/coprateIcon.png";
import compIcon from "../assets/Images/compIcon.png";
//traning img
import TraningImage from "../assets/Images/TraningImg.png";
//carsoulses

import Image from "../assets/Images/image.jpg";
import Image01 from "../assets/Images/sliderImage.webp";
import Image02 from "../assets/Images/sliderimage01.webp";
import dummyImage01 from '../assets/Images/dummyGray.png'
import dummyImage02 from '../assets/Images/dummyGreen.png'





import "../DecelerationImage";

interface NetworkItem {
  id: number;
  name: string;
  image: string;
}

export const NetworkInfo: NetworkItem[] = [
  { id: 1, name: "TECH-BASED EDUCATION", image: NetworkImage },
  { id: 2, name: "TECH-BASED EDUCATION", image: NetworkImage },
  { id: 3, name: "TECH-BASED EDUCATION", image: ImagesEdu2 },
  { id: 4, name: "TECH-BASED EDUCATION", image: NetworkImage },
  { id: 5, name: "TECH-BASED EDUCATION", image: NetworkImage },
  { id: 6, name: "TECH-BASED EDUCATION", image: NetworkImage },
  { id: 7, name: "TECH-BASED EDUCATION", image: NetworkImage },
  { id: 8, name: "TECH-BASED EDUCATION", image: NetworkImage },
];

// MISSION TASK ALL DATA

interface MissionItem {
  id: number;
  name: string;
  amount: string;
  image: string;
}

export const MissionTask: MissionItem[] = [
  { id: 1, name: "NEW BUSINESSES IN PAKISTAN", amount: "200,000", image: bag },
  { id: 2, name: "NEW BUSINESSES IN PAKISTAN", amount: "200,000", image: bag },
  { id: 3, name: "NEW BUSINESSES IN PAKISTAN", amount: "200,000", image: bag },
];

// IMAGE EDUC ALL DATA

interface ImageItem {
  id: number;
  image: string;
}

export const ImagesEduc: ImageItem[] = Array.from({ length: 27 }, (_, i) => ({
  id: i + 1,
  image: ImagesEdu,
}));

//Infomation all data

interface InfoItem {
  id: number;
  heading: string;
  description: string;
  images: string;
  icon?: string;
}

export const Infromation: InfoItem[] = [
  {
    id: 1,
    heading: "OUR PROJECTS",
    description:
      "Established in 2018, Enablers has continuously been working to make Pakistan a growing eCommerce hub, enabling the youth to build an entrepreneurial mindset",
    images: backgourndImage01,
  },
  {
    id: 2,
    heading: "ROBOOSTERS",
    description:
      "Building innovative robotic solutions and fostering a tech-driven future.",
    images: backgourndImage02,
    icon: robuster,
  },
  {
    id: 3,
    heading: "ENABLING VIDEO SERIES",
    description:
      "The crown jewel of Enablers, featuring 200+ free courses to generate passive income.",
    images: backgourndImage03,
    icon: robuster,
  },
  {
    id: 4,
    heading: "CO-WORKING SPACE",
    description:
      "Providing collaborative workspaces for startups and entrepreneurs.",
    images: backgourndImage04,
    icon: robuster,
  },
  {
    id: 5,
    heading: "ENABLERS CERTIFICATIONS",
    description: "Professional certifications to boost your career.",
    images: backgourndImage05,
    icon: robuster,
  },
  {
    id: 6,
    heading: "ENABLERS FRANCHISES",
    description: "Expanding opportunities with Enablers franchise programs.",
    images: backgourndImage06,
    icon: robuster,
  },
];

// Service all Data

interface services {
  id: number;
  icon?: string;
  text?: string;
  name: string;
  iconuser: string;
  iconComp: string;
  iconCoperate: string;
}

export const serviceInfo: services[] = [
  {
    id: 1,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 2,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 3,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 4,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 5,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 6,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 7,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 8,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 9,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 10,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 11,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 12,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 13,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 14,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
  {
    id: 15,
    name: "USA LLC Formation",
    iconuser: userIcon,
    iconComp: compIcon,
    iconCoperate: coperateIcon,
    text: "Visit Website",
  },
];

//Traning data

interface TraningCouseItem {
  id: number;
  name: string;
  image: string;
  np;
  description: string;
  startNow: string;
  timming: string;
  apply: string;
}

export const TraningCourse: TraningCouseItem[] = [
  {
    id: 1,
    name: "Amazon FBA Wholesale",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "September 22, 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 2,
    name: "Amazon FBA Wholesale",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "2 Aug 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 3,
    name: "course1",
    image: TraningImage,
    description: "dfkdflksdjfldsjflkds",
    startNow: "starting from",
    timming: "2 Aug 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 4,
    name: "Amazon FBA Wholesale",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "September 22, 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 5,
    name: "course1",
    image: TraningImage,
    description: "dfkdflksdjfldsjflkds",
    startNow: "starting from",
    timming: "September 22, 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 6,
    name: "course1",
    image: TraningImage,
    description: "dfkdflksdjfldsjflkds",
    startNow: "starting from",
    timming: "September 22, 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 7,
    name: "Amazon FBA Wholesale",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "2 Aug 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 8,
    name: "course1",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "September 22, 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 9,
    name: "course1",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "2 Aug 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 10,
    name: "Amazon FBA Wholesale",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "September 22, 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 11,
    name: "course1",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "2 Aug 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 12,
    name: "Amazon FBA Wholesale",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "September 22, 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 13,
    name: "course1",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "2 Aug 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 14,
    name: "course1",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "September 22, 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
  {
    id: 15,
    name: "Amazon FBA Wholesale",
    image: TraningImage,
    description:
      "Learn Amazon wholesale with Fulfillment by Amazon FBA with a focus on the core concepts for a successful store.",
    startNow: "starting from",
    timming: "September 22, 2025",
    apply: "APPLY NOW",
    np: undefined,
  },
];

//Footer

interface FooterList {
  id: number;
  title: string;
}

export const FooterList: FooterList[] = [
  {
    id: 1,
    title: "About",
  },
  {
    id: 1,
    title: "Services",
  },
  {
    id: 1,
    title: "MeetUps",
  },
  {
    id: 1,
    title: "Fast",
  },
  {
    id: 1,
    title: "Track",
  },
  {
    id: 1,
    title: "EVS",
  },
  {
    id: 1,
    title: "Marketplace",
  },
  {
    id: 1,
    title: "Training",
  },
  {
    id: 1,
    title: "Bundles",
  },
  {
    id: 1,
    title: "Our Locations",
  },
  {
    id: 1,
    title: "Book Daily MeetUp",
  },
];

interface FooterInfo {
  id: number;
  title: string;
}

export const FooterInfo: FooterInfo[] = [
  {
    id: 1,
    title: "Female Wings",
  },
  {
    id: 1,
    title: "Blog",
  },
  {
    id: 1,
    title: "Newpaper",
  },
  {
    id: 1,
    title: "Press",
  },
  {
    id: 1,
    title: "Careers",
  },
  {
    id: 1,
    title: "Book Consultant",
  },
  {
    id: 1,
    title: "Sponsorship",
  },
  {
    id: 1,
    title: "Our Publication ",
  },
  {
    id: 1,
    title: "School of Enablers",
  },
  {
    id: 1,
    title: "Our Locations",
  },
  {
    id: 1,
    title: "Our Facebook Group",
  },
];

//Carsoules

interface CartsAll {
  id: number;
  image: string;
}

export const CarsoulesCart: CartsAll[] = [
  {
    id: 1,
    image: dummyImage01,
  },
  {
    id: 1,
    image: dummyImage02,
  },
  {
    id: 1,
    image: dummyImage01,
  },
  {
    id: 1,
    image: dummyImage02,
  },
];
