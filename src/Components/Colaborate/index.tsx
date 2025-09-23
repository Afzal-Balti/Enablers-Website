import React from "react";
import collaborationLogo from "../../assets/Images/logoColaboration.webp";
import { TextComponent, ViewAllText } from "../../CommonText";

function ColaboratTeam() {
  return (
    <>
      <div className="w-full py-8 sm:py-12 lg:py-20">
        <img
          src={collaborationLogo}
          className="w-full h-auto"
          alt="Collaboration Logos"
        />
        <div className="w-full flex justify-center p-4 sm:p-5 mt-4 sm:mt-6">
          <div className="w-full sm:w-64 lg:w-72 justify-center  flex flex-row h-14 sm:h-16 bg-[#9cee69] cursor-pointer hover:bg-black px-8 sm:px-12 py-3 sm:py-5 gap-4 sm:gap-6">
            <hr className="w-10 sm:w-12 border-t-4 text-white my-2 sm:my-3" />
            <p className="text-white text-base sm:text-lg lg:text-xl font-poppins font-bold ">
              <TextComponent text={ViewAllText} />
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default ColaboratTeam;
