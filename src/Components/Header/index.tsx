import React from "react";
import CarouselComp from "../../Components/Carousel/index";
import award from "../../assets/Images/awards.webp";

function HeaderComp() {
  return (
    <>
      <div className="lg:w-[40%] lg:block justify-center py-6 lg:py-10 px-4">
        <div className="w-full  max-w-[80%] mx-auto">
          <p className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold tracking-wide">
            PAKISTAN LARGEST ECOMMERCE NETWORK
          </p>
          <p className="text-xl sm:text-2xl lg:text-3xl tracking-wide py-6 lg:py-10">
            Enablers is directing the people of Pakistan towards business
            growth, working on the biggest markets of the world, and becoming
            successful entrepreneurs.
          </p>
          <div className="w-full">
            <img src={award} className="w-full h-auto" alt="Award" />
          </div>
        </div>
      </div>

      <div className="lg:w-[60%] max-md:hidden max-sm:hidden w-full relative h-[300px]">
        <div className="absolute top-[140%] w-[80%]  max-md:hidden max-sm:hidden   left-0 mx-[20%] bg-[#9cee69]  h-full z-0"></div>
        <div className="relative w-full  h-[260px] z-50">
          <CarouselComp />
        </div>
      </div>
    </>
  );
}

export default HeaderComp;
