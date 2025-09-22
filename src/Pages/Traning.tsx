import React from "react";
import Navbar from "../Components/Navbar/index";
import serviceImg from "../assets/Images/Enablers-trainings.png";
import Footer from "../Components/Footer/index";
import { TraningCourse } from "../Data/MockData";
import "../DecelerationImage";

const Traning: React.FC = () => {
  return (
    <div className="w-full min-h-screen">
      <Navbar />
      <div className="w-full relative bg-[#f2f2f2]">
        <img
          src={serviceImg}
          className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover"
          alt="Training Banner"
        />
        <div className="flex flex-row gap-2 sm:gap-3 absolute top-6 sm:top-12 md:top-16 lg:top-20 left-4 sm:left-8 md:left-12 lg:left-16 z-50">
          <hr className="w-8 sm:w-10 md:w-12 border-t-4  mt-2 sm:mt-3 md:mt-4" />
          <p className="font-poppins text-lg sm:text-xl md:text-2xl font-normal text-white drop-shadow-md">
            WE PROVIDE
          </p>
        </div>
        <p className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl p-4 sm:p-6 md:p-8 absolute top-12 sm:top-20 md:top-24 lg:top-28 left-4 sm:left-8 md:left-12 lg:left-16 z-50 text-white drop-shadow-lg">
          ENABLERS SERVICES DIRECTORY
        </p>

        <div className="w-full px-4 sm:px-8 md:px-12   py-6 sm:py-8 md:py-12">
          <div className="w-full  mx-auto py-8 lg:p-20 sm:py-12">
            <h2 className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl px-4 sm:px-0">
              ECOMMERCE TRAINING PROGRAMS THAT WORK
            </h2>
            <p className="font-poppins text-base sm:text-lg md:text-xl lg:text-2xl px-4  sm:px-0 mt-3 sm:mt-4">
              Step out of your comfort zone because Enablers has brought the
              perfect learning experience for your entrepreneurial growth.
            </p>

            <div className="w-full lg:my-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 px-4 sm:px-0 py-8 sm:py-12 md:py-16">
              {TraningCourse.map((item) => (
                <div
                  key={item.id}
                  className="bg-white shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
                >
                  <div
                    className="relative h-48 sm:h-56 md:h-64 lg:h-80 bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.image})` }}
                  >
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center px-4">
                      <h2 className="text-white text-lg sm:text-xl md:text-2xl font-bold text-center font-poppins">
                        {item.name}
                      </h2>
                    </div>
                  </div>
                  <div className="p-4 sm:p-6 md:p-8">
                    <p className="text-gray-700 font-poppins text-sm sm:text-base md:text-lg h-24 sm:h-28 md:h-32 overflow-hidden">
                      {item.description}
                      <hr className="w-full border-t border-orange-500 my-3 " />
                    </p>

                    <p className="text-black text-base sm:text-lg md:text-xl lg:text-2xl font-bold">
                      {item.startNow.toUpperCase()} <br />
                      {item.timming.toUpperCase()}
                    </p>
                    <button className="w-full h-12 sm:h-14 md:h-16 bg-blue-600 text-white font-poppins font-semibold text-sm sm:text-base md:text-lg mt-4 sm:mt-6  hover:bg-black transition-colors duration-300">
                      {item.apply}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Traning;
