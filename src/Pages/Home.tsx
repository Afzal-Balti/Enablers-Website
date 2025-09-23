import React, { useState } from "react";
import Navbar from "../Components/Navbar/index";
import Footer from "../Components/Footer/index";
import EnablerNetwrok from "../Components/NetworkInfo";
import ColaboratTeam from "../Components/Colaborate";
import HeaderComp from "../Components/Header";
import { AsSeenOn, EnablerHelp, TextComponent } from "../CommonText";

const Home: React.FC = () => {
  return (
    <div className="w-full">
      <Navbar />
      <div className="w-full flex flex-col lg:flex-row">
        <HeaderComp />
      </div>
      <EnablerNetwrok />

      <div className="w-full p-4 sm:p-8 lg:p-16 bg-[#F2F2F2]">
        <h2 className="font-poppins font-bold text-2xl sm:text-3xl lg:text-4xl">
          <TextComponent text={AsSeenOn} />
        </h2>
        <p className="font-poppins text-base sm:text-lg lg:text-xl tracking-wide py-2">
          <TextComponent text={EnablerHelp} />
        </p>
        <ColaboratTeam />
        <Footer />
      </div>
    </div>
  );
};

export default Home;
