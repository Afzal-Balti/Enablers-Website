import React from "react";
import Navbar from "../Components/Navbar/index";
import serviceImg from "../assets/Images/Enablers-trainings.png";
import userIcon from "../assets/Images/userIcon.png";
import Footer from "../Components/Footer/index";
import { serviceInfo } from "../Data/MockData";
import "../DecelerationImage";

const Service: React.FC = () => {
  return (
    <div className="w-full">
      <Navbar />
      <div className="w-full relative">
        <img
          src={serviceImg}
          className="lg:w-full md:w-full w-full lg:h-full md:h-60 h-60 object-cover"
          alt="Service Banner"
        />
        <p className=" font-poppins font-bold text-3xl sm:text-4xl md:text-5xl p-4 sm:p-6 md:p-8 absolute top-10 sm:top-20 md:top-24 left-4 sm:left-10 md:left-16 z-50 text-white">
          ENABLERS SERVICES DIRECTORY
        </p>
        <div className="w-full bg-[#f2f2f2] text-center py-8 sm:py-12 md:py-14">
          <input
            className="w-11/12 sm:w-3/4 md:w-1/2 h-12 sm:h-16 md:h-20 font-poppins text-base sm:text-lg md:text-xl bg-[#f0f8ff] px-4 sm:px-6 rounded-full outline-none border-[#9cee69] border-2"
            type="text"
            placeholder="Search Service"
          />
        </div>

        <div className="w-full px-4 sm:px-8 md:px-16 lg:px-32 bg-[#f2f2f2] py-8 sm:py-12 md:py-16">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {serviceInfo.map((item) => (
              <div
                key={item.id}
                className="w-full flex flex-col items-center text-center p-6 sm:p-8 md:p-12 rounded-xl bg-white border-[#9cee69] border-4 transition-shadow duration-300 hover:shadow-xl cursor-pointer"
              >
                <img
                  src={item.iconuser}
                  className="w-16 sm:w-20 md:w-24 h-auto"
                  alt="User Icon"
                />
                <p className="font-poppins text-xl sm:text-2xl md:text-3xl font-bold mt-4">
                  {item.name}
                </p>
                <div className="w-full flex flex-row shadow-md  items-center lg:p-0 md:p-5 sm:p-5   mt-5  ">
                  <div className="border-r-2 w-full h-32 p-4  ">
                    <img
                      src={item.iconCoperate}
                      className="w-16 sm:w-24 md:w-32 h-auto"
                      alt="Corporate Icon"
                    />
                    <button className="w-24 sm:w-28 md:w-32 h-8 sm:h-9 md:h-10 bg-[#9cee69] hover:bg-black  mt-4 sm:mt-5 rounded-md text-white font-poppins text-sm sm:text-base">
                      {item.text}
                    </button>
                  </div>
                  <div className=" w-full h-32 p-3  ">
                    <img
                      src={item.iconComp}
                      className="w-16 sm:w-24 md:w-32 h-auto"
                      alt="Corporate Icon"
                    />
                    <button className="w-24 sm:w-28 md:w-32 h-8 sm:h-9 md:h-10 bg-[#9cee69] hover:bg-black mt-4 sm:mt-5 rounded-md text-white font-poppins text-sm sm:text-base">
                      {item.text}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="w-full bg-white p-6 sm:p-8 md:p-12 mt-14 ">
            <div className="w-full py-5">
              <h2 className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl py-2 text-red-500">
                Disclaimer
              </h2>
              <p className="font-poppins text-lg sm:text-xl md:text-2xl py-2">
                Please read the following clauses before proceeding with
                businesses listed here:
              </p>
              <ul className="list-disc pl-5">
                <li className="font-poppins text-base sm:text-lg md:text-2xl py-2">
                  Enablers Services Directory is listing services providers
                  only. Once in agreement with the company, clients are solely
                  responsible for their proceedings.
                </li>
                <li className="font-poppins text-base sm:text-lg md:text-2xl py-2">
                  Enablers Services Directory will feature reviews posted by
                  users on each brand. Please refer to our guidelines for
                  posting reviews.
                </li>
                <li className="font-poppins text-base sm:text-lg md:text-2xl py-2">
                  Enablers Services Directory is working for marketing purposes
                  only, promoting the businesses listed on our platform.
                </li>
                <li className="font-poppins text-base sm:text-lg md:text-2xl py-2">
                  All businesses listed here are registered users. Enablers
                  Services Directory is only responsible for listing and
                  promoting such brands.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full bg-white py-8 sm:py-10 md:py-12">
        <h2 className="font-poppins text-3xl sm:text-4xl md:text-5xl font-bold px-4 sm:px-8 md:px-16 lg:px-32">
          How Does It Work?
        </h2>
        <p className="font-poppins text-lg sm:text-xl md:text-2xl tracking-normal px-4 sm:px-8 md:px-16 lg:px-32 py-3">
          Joining Enablers Services Directory Is Simple. All You Need To Do Is
          To Register Your Brand With Enablers Services Directory, Provide Us
          With Relevant Details Regarding Your Service Domain And Our Team Will
          Review your business. (If approved then it will be visible on this
          page)
        </p>

        <div className="w-full flex flex-col sm:flex-row justify-between items-center mt-6 sm:mt-8 md:mt-10 px-4 sm:px-8 md:px-16">
          {[1, 2, 3, 4].map((_, index) => (
            <div
              key={index}
              className="flex flex-row gap-4 sm:gap-8 md:gap-16 items-center my-4 sm:my-0"
            >
              <hr className="lg:w-36  max-md:hidden  md:w-48 border-t-4 border-orange-400" />
              {index < 3 && (
                <img
                  src={userIcon}
                  className="w-12 sm:w-16 md:w-20 h-auto"
                  alt="User Icon"
                />
              )}
            </div>
          ))}
        </div>

        <div className="w-full flex justify-center mt-8 sm:mt-10 md:mt-12 lg:py-6">
          <div className="w-80 sm:w-96 h-12 sm:h-14 md:h-16 bg-[#9cee69] hover:bg-black cursor-pointer text-white flex items-center justify-center shadow-lg transition-colors duration-300">
            <div className="flex items-center space-x-4">
              <hr className="w-12 sm:w-16 border-t-4 border-white" />
              <p className="font-poppins font-bold tracking-widest">
                GET MEMBERSHIP
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Service;
