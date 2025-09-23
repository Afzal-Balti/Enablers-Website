import React, { useState } from "react";
import Logo from "../../assets/Images/logo.webp";
import ContactLogo from "../../assets/Images/Enablers08.png";
import { useNavigate } from "react-router-dom";
import { FaUser, FaBars, FaTimes } from "react-icons/fa";
import "../../DecelerationImage";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean | null>(false);
  const navigate = useNavigate();
  return (
    <div className="w-full ">
      <div className="lg:w-full  md:w-full w-full   lg:h-52 md:h-20 h-20  lg:bg-[#9cee69]  md:bg-none bg-none lg:py-6 md:py-0 py-0 ">
        <div className="lg:w-full md:w-full w-full lg:h-40 md:h-32 h-32  bg-[#ffffff] flex flex-row justify-evenly">
          <div className="lg:w-1/3 md:w-full w-full lg:py-20 md:py-6 lg:px-10 py-2 md:px-0 px-0 ">
            <img src={Logo} className="lg:w-72 md:w-52 w-52 p-3"></img>
          </div>

          <div className="md:w-full  w-full max-lg:hidden flex md:flex-row justify-around md:mt-12  font-poppins font-bold ">
            <p className="py-4  hover:text-[#9cee69] hover:underline underline-offset-[22px] cursor-pointer ">
              CETOGOREIS
            </p>
            <p className="py-4 hover:text-[#9cee69] hover:underline underline-offset-[22px] cursor-pointer ">
              ABOUT
            </p>
            <p
              className="py-4 hover:text-[#9cee69] hover:underline underline-offset-[22px] cursor-pointer "
              onClick={() => navigate("/service")}
            >
              SERVICE
            </p>
            <div className="w-28 h-14 py-4 bg-[#9cee69] group-hover: hover:bg-green-500  hover:underline underline-offset-[22px]  cursor-pointer">
              <p
                className="w-full text-center text-white   hover:underline underline-offset-[22px] cursor-pointer "
                onClick={() => navigate("/traning")}
              >
                TRANINGS
              </p>
            </div>
            <p className="py-4 hover:text-[#9cee69] hover:underline underline-offset-[22px] cursor-pointer ">
              KIDS CLUB
            </p>
            <div className="w-32 h-14 py-4  bg-[#9cee69] group-hover: hover:underline underline-offset-[23px] hover:bg-green-500 cursor-pointer">
              <p className="text-center  cursor-pointer  text-white">
                YOUNG FEST
              </p>
            </div>
            <p className="py-4 hover:text-[#9cee69] hover:underline underline-offset-[22px] cursor-pointer ">
              CERTIFICATIONS
            </p>
            <p className="py-4 hover:text-[#9cee69] hover:underline underline-offset-[22px] cursor-pointer ">
              WORC
            </p>
            <p className="py-4 hover:text-[#9cee69] hover:underline underline-offset-[22px]  cursor-pointer ">
              SCHOOL
            </p>
            <p className="py-4 hover:text-[#9cee69] hover:underline  underline-offset-[22px] cursor-pointer ">
              COLLEGE
            </p>
            <p className="py-4 hover:text-[#9cee69] hover:underline underline-offset-[22px] cursor-pointer ">
              LOCATIONS
            </p>
          </div>

          <div className="lg:hidden py-6 p-4 ">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 text-3xl"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          <div className="lg:w-80 sm:p-4  lg:py-3 md:py-3  ">
            <div className="lg:w-32 md:w-16 w-16 lg:h-full md:h-20 h-20 bg-[#9cee69] hover:bg-green-500 cursor-pointer lg:mx-8 md:mx-0 mx-0 justify-items-center lg:py-4 md:py-2 py-2">
              <img
                src={ContactLogo}
                className=" lg:w-10 md:w-9 w-9 lg:h-10 md:h-9 h-9 p-1 "
              ></img>
              <p className="text-white lg:py-2 md:py-1 py-1 lg:text-2xl md:text-sm text-sm">
                Support
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
