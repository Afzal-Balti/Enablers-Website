import React from "react";
import logo from "../../assets/Images/logo.webp";
import coparativeLogo from "../../assets/Images/Enablers03.webp";
import "../../DecelerationImage";
import { FooterInfo, FooterList } from "../../Data/MockData";

const Footer: React.FC = () => {
  return (
    <div className="w-full bg-[#f2f2f2]">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 p-4 sm:p-6 lg:p-8">
        <div>
          <div className="w-full">
            <img
              src={logo}
              className="w-64 sm:w-72 lg:w-80 h-auto mt-6 sm:mt-12 lg:mt-28"
              alt="Logo"
            />

            <div className="w-full sm:w-72 lg:w-96 h-10 lg:p-1 lg:py-3 sm:h-12 bg-[#9cee69] mt-6 sm:mt-12 lg:mt-40 flex flex-row hover:bg-black cursor-pointer ">
             
              <button className=" font-poppins text-white font-bold text-sm sm:text-base lg:p-0 lg:px-8 ">
                Become a seller on wish marketplace
              </button>
            </div>

            <p className="w-64 sm:w-72 lg:w-80 font-poppins text-xs sm:text-sm py-3">
              An emerging marketplace Reach millions of customers nationwide
              through wisemarket. A Leading smart devices platform in Pakistan
            </p>
          </div>
        </div>
        <div className="text-lg sm:text-xl lg:text-2xl font-poppins cursor-pointer mt-6 sm:mt-8 lg:mt-0">
          {FooterList.map((item) => {
            return (
              <>
                <p className="hover:text-orange-400 py-1 ">{item.title}</p>
              </>
            );
          })}
        </div>
        <div className="text-lg sm:text-xl lg:text-2xl font-poppins cursor-pointer mt-6 sm:mt-8 lg:mt-0">
          {FooterInfo.map((item) => {
            return (
              <>
                <p className="hover:text-orange-400 py-1 ">{item.title}</p>
              </>
            );
          })}
        </div>
        <div className="w-full py-6 sm:py-8 lg:py-0 mt-6 sm:mt-8 lg:mt-0">
          <h2 className="w-full font-poppins text-3xl sm:text-4xl lg:text-5xl font-bold -tracking-normal">
            CONTACT US
          </h2>
          <p className="w-full sm:w-80 lg:w-96 font-poppins text-xl sm:text-2xl lg:text-3xl py-2">
            We Would Love TO Talk To You
          </p>
          <p className="font-poppins text-xl sm:text-2xl lg:text-3xl py-2">
            +92 345 48439302
          </p>
          <hr className="lg:w-full md:w-full w-full border-t-4 text-gray-600 my-3  " />
          <div className="w-full flex justify-center  ">
            <div className=" lg:w-full md:w-full w-full flex flex-row h-14 sm:h-16 bg-[#9cee69] justify-center cursor-pointer hover:bg-black px-8 sm:px-12 py-3 sm:py-5 gap-4 sm:gap-6">
              <hr className="w-10 sm:w-12 border-t-4 text-white my-2 sm:my-3" />
              <p className="text-white text-base sm:text-lg lg:text-xl  font-poppins font-bold">
                CONTACT SUPPORT
              </p>
            </div>
          </div>
          <p className="font-poppins text-xl sm:text-2xl lg:text-3xl py-4">
            10:00 AM to 07:00 PM (Mon - Fri)
          </p>
        </div>
      </div>
      <div className="w-full p-4 sm:p-6 lg:p-9">
        <hr className="w-full border-t-4 text-gray-600 my-3" />
        <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-center py-4">
          OUR FRIENDS
        </h2>
        <div className="w-full flex justify-center py-6 sm:py-8 lg:py-10">
          <img
            src={coparativeLogo}
            className="w-full sm:w-[90%] lg:w-[80%] h-auto"
            alt="Cooperative Logo"
          />
        </div>
        <hr className="w-full border-t-4 text-gray-600 my-6 sm:my-8 lg:my-10" />
        <div className="text-center">
          <p className="py-3 sm:py-4 lg:py-5 font-poppins text-lg sm:text-xl lg:text-2xl">
            Terms & Conditions - Privacy Policy
          </p>
          <p className="font-poppins text-lg sm:text-xl lg:text-2xl">
            Developed By Afzal
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
