import React from "react";
import computerIcon from "../../assets/Images/comptuer-icon.png";
import logouser from "../../assets/Images/Enablers10.png";
import {
  FindOutMoreBtn,
  TextComponent,
  TraningPara,
  TraningParagh,
  TraningText,
  WorldClassPara,
  WorldClassParagh,
  WorldClassText,
} from "../../CommonText";

function CompanyInfo() {
  return (
    <>
      <div className="w-full flex flex-col lg:flex-row py-2 sm:py-4">
        <div className="lg:w-1/2 w-full bg-[#067ef5] p-4 sm:p-5 lg:p-10">
          <div className="w-full">
            <div className="flex flex-row justify-between">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white font-poppins font-bold py-6 tracking-wide">
                <TextComponent text={TraningText} />
              </h2>
              <img
                src={logouser}
                className="w-12 h-12 object-contain"
                alt="User Icon"
              />
            </div>
            <p className="font-poppins text-lg sm:text-xl lg:text-3xl tracking-wide text-white py-4">
              <TextComponent text={TraningPara} />
              <br />
              <br />
              <TextComponent text={TraningParagh} />
            </p>
          </div>
          <div className="group w-full sm:w-80 lg:w-96 h-14 sm:h-16 bg-black hover:bg-white text-center mt-6 lg:mt-10">
            <button className="w-full font-poppins font-bold py-3 sm:py-4 tracking-wide">
              <div className="w-full hover:text-orange-600 flex gap-4 justify-center">
                <hr className="w-10 sm:w-12 border-t-4 group-hover:border-orange-400 my-2 sm:my-3" />
                <p className="text-white text-base sm:text-lg lg:text-xl group-hover:text-orange-500 ">
                  <TextComponent text={FindOutMoreBtn} />
                </p>
              </div>
            </button>
          </div>
        </div>
         <div className="lg:w-1/2 w-full bg-[#f05c2f] p-4 sm:p-5 lg:p-10">
          <div className="w-full">
            <div className="flex flex-row justify-between">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white font-poppins font-bold py-6 tracking-wide">
                 <TextComponent text = {WorldClassText}/>
              </h2>
              <img
                src={computerIcon}
                className="w-12 h-12 object-contain"
                alt="Computer Icon"
              />
            </div>
            <p className="font-poppins text-lg sm:text-xl lg:text-3xl tracking-wide text-white py-4">
                 <TextComponent text={WorldClassPara}/>
              <br />
              <br />
             <TextComponent text={WorldClassParagh}/>
            </p>
          </div>
          <div className="group w-full sm:w-80 lg:w-96 h-14 sm:h-16 bg-black hover:bg-white text-center mt-6 lg:mt-10">
            <button className="w-full font-poppins font-bold py-3 sm:py-4 tracking-wide">
              <div className="w-full hover:text-orange-600 flex gap-4 justify-center">
                <hr className="w-10 sm:w-12 border-t-4 group-hover:border-orange-400 my-2 sm:my-3" />
                <p className="text-white text-base sm:text-lg lg:text-xl group-hover:text-orange-500 ">
                 <TextComponent text={FindOutMoreBtn}/>
                </p>
              </div>
            </button>
          </div>


        </div>

      </div>
    </>
  );
}

export default CompanyInfo;
