import React from "react";

import AwardImage from "../../assets/Images/Enablers12.webp";

import "../../DecelerationImage";
import { MissionTask } from "../../Data/MockData";

const Carts: React.FC = () => {
  return (
    <>
      <div className="w-full  py-0 ">
        <img src={AwardImage} className="w-full h-auto" alt="Award Banner" />
      </div>
      <div className="w-full flex flex-col lg:flex-row">
        <div className="lg:w-1/2 w-full bg-[#3a3a3a] p-6 sm:p-10 lg:p-28">
          <div className="w-full">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white font-poppins font-bold py-6 tracking-wide">
              OUR MISSION
            </h2>
            <p className="font-poppins text-lg sm:text-xl lg:text-3xl tracking-wide text-white">
              Enablers is dedicated to enabling Pakistan as one of the largest
              eCommerce hubs in the world. Our team has exclusively devoted to
              helping the people of this country become entrepreneurs and work
              on international platforms. We aim to create 2 million employment
              opportunitie
            </p>
          </div>
          <div className="w-full sm:w-80 lg:w-96 h-14 sm:h-16 mt-6 lg:mt-10 bg-[#067ef5] hover:bg-black text-center">
            <button className="text-white w-full font-poppins font-bold py-3 sm:py-4 tracking-wide">
              <div className="w-full flex gap-4 justify-center">
                <hr className="w-10 sm:w-12 border-t-4 font-bold text-white my-2" />
                <p className="text-white text-base sm:text-lg lg:text-xl">
                  FIND OUT MORE
                </p>
              </div>
            </button>
          </div>
        </div>
        <div className="lg:w-1/2 w-full bg-[#242424] p-4 sm:p-5 lg:p-10">
          <div className="w-full flex flex-wrap gap-4 sm:gap-7 lg:gap-14 mt-6 sm:mt-8 lg:mt-28 p-4 sm:p-5 lg:p-10">
            {MissionTask.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="flex">
                  <img
                    src={item.image}
                    className="w-12 h-12 object-contain"
                    alt="Icon"
                  />
                </div>
                <div className="w-40 sm:w-48 lg:w-52 h-24 text-white py-3">
                  <p className="font-poppins font-bold text-xl sm:text-2xl lg:text-3xl">
                    {item.amount}
                  </p>
                  <p className="font-poppins text-base sm:text-lg lg:text-2xl py-2">
                    {item.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Carts;
