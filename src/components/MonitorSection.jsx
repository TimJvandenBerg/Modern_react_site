import React from "react";
import monitorCardImg from "../assets/monitor-card.webp";
import { IoMdArrowRoundForward } from "react-icons/io";

const MonitorSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24">
        {/* links  */}
        <div className="md:w-1/2 w-full">
          <p className="text-green-500 font-semibold to uppercase">Monitor</p>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mt-4 mb-6 md:w-3/5">
            Introduceer de nieuwe caroussel van productiviteit
          </h2>
          <p>
            In deze caroussel van productiviteit kan je eenvoudig je schema's
            beheren en aanpassen. Zo kan je altijd en overal je schema's
            bekijken en aanpassen.
          </p>

          <a
            href="#"
            className="text-blue-500 font-semibold flex items-center gap-2 hover:gap-4 transition-all"
          >
            Verken de caroussel
            <IoMdArrowRoundForward className="size-5" />
          </a>
        </div>

        {/* rechts */}
        <div className="w-full md:w-1/2">
          <img
            src={monitorCardImg}
            alt="Schema! plaatje"
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default MonitorSection;
