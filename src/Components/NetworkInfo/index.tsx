import React, { useState } from "react";
import { ImagesEduc, Infromation, NetworkInfo } from "../../Data/MockData";

import Img01 from "../../assets/Images/Enablers04.webp";
import Img02 from "../../assets/Images/Enablers05.webp";

import backgourndImage03 from "../../assets/Images/background03.webp";
import * as motion from "motion/react-client";
import Carts from "../Carts";
import CompanyInfo from "../Company";

const defaultBackground = backgourndImage03;
function EnablerNetwrok() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <>
      <div className="w-full p-4 sm:p-6 lg:p-10  lg:mt-40 ">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold tracking-wide text-center py-8 sm:py-12 lg:py-16">
          PAKISTAN'S LARGEST ECOMMERCE NETWORK
        </h1>
        <div className="w-full flex flex-wrap gap-4 sm:gap-6 lg:gap-8 justify-center p-4">
          {NetworkInfo.map((item) => (
            <motion.div
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              key={item.id}
              className="w-full sm:w-80 lg:w-96 lg:h-80 bg-white gap-y-6 flex flex-col items-center text-center p-6 sm:p-8 lg:p-10 rounded-xl hover:shadow-2xl transition-shadow duration-300 ease-in-out cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 sm:w-32 lg:w-40 h-16 sm:h-18 lg:h-40 mb-4 object-contain"
              />
              <p className="font-semibold text-gray-800 font-poppins text-lg sm:text-xl lg:text-2xl p-3">
                {item.name}
              </p>
            </motion.div>
          ))}
        </div>
        <div className="w-full  sm:p-8 lg:p-16 ">
          <hr className="w-full border-t-2 text-black py-16  " />

          <Carts />

          <div className="w-full py-8 sm:py-12 lg:py-24">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-poppins font-bold">
              WHAT WE OFFER
            </h2>
            <p className="w-full sm:w-[85%] font-poppins text-lg sm:text-xl lg:text-3xl py-3 tracking-wide">
              We’re a team of passionate, dedicated people who have one
              overreaching goal – Your Success is Our Success
            </p>
            <CompanyInfo />

            <div className="w-full py-8 sm:py-12 lg:py-24">
              <h2 className="w-full font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl tracking-wide">
                Removing Barriers In Ecommerce Success
              </h2>
              <p className="w-full font-poppins text-2xl sm:text-3xl lg:text-4xl py-5">
                We’re striving to create an entrepreneurial ecosystem that would
                encompass excellence and brilliance
              </p>
              <div className="w-full flex lg:flex-row py-2 sm:py-4">
                <div className="w-full relative flex flex-row  cursor-pointer overflow-hidden  ">
                  <motion.img
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.8 }}
                    src={Img01}
                    className="lg:w-full w-full h-auto"
                    alt="Image 1"
                  />
                  <div className="w-[63%] h-72 bg-[#9cee69] absolute z-20 top-80">
                    <div className="w-full p-12 ">
                      <h2 className=" font-poppins text-4xl text-white font-bold">
                        SAQIB AZHAR
                      </h2>
                      <p className="font-poppins text-2xl text-white">
                        CEO & CO-FOUNDER
                      </p>
                      <div className="group w-full  sm:w-80 lg:w-96 h-14 sm:h-16 bg-black hover:bg-white text-center mt-6 lg:mt-10">
                        <button className="w-full font-poppins font-bold py-3 sm:py-4 tracking-wide">
                          <div className="w-full hover:text-orange-600 flex gap-4 justify-center">
                            <hr className="w-10 sm:w-12 border-t-4 group-hover:border-orange-400 my-2 sm:my-3" />
                            <p className="text-white text-base sm:text-lg lg:text-xl group-hover:text-orange-500 ">
                              FIND OUT MORE
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full relative flex flex-col  overflow-hidden cursor-pointer lg:mt-0 mt-8">
                  <motion.img
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.8 }}
                    src={Img02}
                    className="lg:w-full w-full h-auto"
                    alt="Image 2"
                  />
                  <div className="w-[63%] h-72 bg-[#9cee69] absolute z-20 top-80">
                    <div className="w-full p-12 ">
                      <h2 className=" font-poppins text-4xl font-bold text-white">
                        FAISAL AZHAR
                      </h2>
                      <p className="font-poppins text-2xl text-white">
                        COO & CO-FOUNDER
                      </p>
                      <div className="group w-full  sm:w-80 lg:w-96 h-14 sm:h-16 bg-black hover:bg-white text-center mt-6 lg:mt-10">
                        <button className="w-full font-poppins font-bold py-3 sm:py-4 tracking-wide">
                          <div className="w-full hover:text-orange-600 flex gap-4 justify-center">
                            <hr className="w-10 sm:w-12 border-t-4 group-hover:border-orange-400 my-2 sm:my-3" />
                            <p className="text-white text-base sm:text-lg lg:text-xl group-hover:text-orange-500 ">
                              FIND OUT MORE
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full">
              <h2 className="w-full font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl tracking-wide">
                Collaborated with
              </h2>
              <p className="w-full font-poppins text-lg sm:text-xl lg:text-3xl tracking-wide py-4">
                We take pride in collaborating with numerous government and
                private organizations in our venture to create Pakistan as an
                eCommerce hub.
              </p>
              <div className="w-full grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 py-6 sm:py-10 justify-center">
                {ImagesEduc.map((item) => (
                  <div
                    key={item.id}
                    className="w-full border-2 flex justify-center items-center"
                  >
                    <img
                      src={item.image}
                      className="p-2 sm:p-4 lg:p-10 w-full h-auto object-contain"
                      alt="Collaborator"
                    />
                  </div>
                ))}
              </div>
              <div className="w-full flex justify-center p-4 sm:p-5">
                <div className="w-full sm:w-80 lg:w-96 justify-center  flex flex-row h-14 sm:h-16 bg-[#9cee69] cursor-pointer hover:bg-black px-8 sm:px-12 py-3 sm:py-5 gap-4 sm:gap-6">
                  <hr className="w-10 sm:w-12 border-t-4 text-white my-2 sm:my-3" />
                  <p className="text-white text-base sm:text-lg lg:text-xl font-poppins font-bold ">
                    FIND OUT MORE
                  </p>
                </div>
              </div>
            </div>
            <div
              className="w-full mt-6 sm:mt-8 lg:mt-10 transition-all duration-500 ease-in-out"
              style={{
                backgroundImage: `url(${
                  hover
                    ? Infromation.find((item) => item.id === hover)?.images
                    : defaultBackground
                })`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-black bg-opacity-60">
                {Infromation.map((item) => (
                  <>
                    {item.id === 1 ? (
                      <div className="w-full mt-3 sm:mt-4 hover:bg-blue p-6 ">
                        <h1 className="font-poppins font-bold text-xl sm:text-2xl md:text-3xl lg:text-5xl text-white">
                          OUR PROJECT
                        </h1>
                        <p className="font-poppins text-sm sm:text-base md:text-lg lg:text-2xl tracking-wide py-2 sm:py-3 md:py-4 lg:py-5 text-white">
                          Established in 2018, Enablers has continuously been
                          working to make Pakistan a growing eCommerce hub,
                          enabling the youth to build an entrepreneurial mindset
                        </p>
                        <div className="w-72 max-w-[280px]  sm:max-w-sm flex flex-row h-12 sm:h-14 lg:h-16 px-4 sm:px-8 lg:px-10 bg-transparent border-2 cursor-pointer group-hover: hover:bg-[#067ef5] hover:border-0 py-2 sm:py-3 lg:py-5 gap-4 sm:gap-6 lg:gap-10">
                          <hr className="w-8 sm:w-10 lg:w-12 border-t-4 text-white my-1 sm:my-2 lg:my-3" />
                          <p className="text-white text-sm sm:text-base lg:text-xl font-poppins font-bold">
                            VIEW ALL
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div
                        key={item.id}
                        className="w-full cursor-pointer hover:bg-[#9cee69] border-2 p-4 sm:p-6 md:p-8 lg:p-12 transition-all duration-300 relative"
                        onMouseEnter={() => setHover(item.id)}
                        onMouseLeave={() => setHover(null)}
                      >
                        <div className="relative z-10">
                          <h2 className="font-poppins font-bold text-xl sm:text-2xl md:text-3xl lg:text-5xl text-white">
                            {item.heading}
                          </h2>
                          {hover === item.id && (
                            <p className="font-poppins text-sm sm:text-base md:text-lg lg:text-2xl tracking-wide py-2 sm:py-3 md:py-4 lg:py-5 text-white">
                              {item.description}
                            </p>
                          )}
                          <div className="mt-2 sm:mt-3 lg:mt-4">
                            <img
                              src={item.icon}
                              alt={item.heading}
                              className="max-w-[60px] sm:max-w-[80px] md:max-w-[100px] lg:max-w-[120px] h-auto"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default EnablerNetwrok;
