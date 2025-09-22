import React from "react";
import { Carousel } from "antd";
import Image from "../../assets/Images/image.jpg";
import Image01 from "../../assets/Images/sliderImage.webp";
import Image02 from "../../assets/Images/sliderimage01.webp";
import "../../DecelerationImage";
import { CarsoulesCart } from "../../Data/MockData";

const CarouselComp: React.FC = () => {
  return (
    <div className="relative lg:w-[95%] w-full ">
      <Carousel
        effect="fade"
        autoplay
        dots={{ className: "custom-dots" }}
        className="w-full h-[720px] "
      >
        {CarsoulesCart.map((item) => {
          return (
            <>
              <div className="w-full]">
                <img
                  src={item.image}
                  alt="Hero Slide 2"
                  className="w-full h-[620px]"
                />
              </div>
            </>
          );
        })}
      </Carousel>
    </div>
  );
};

export default CarouselComp;
