import React from "react";
import scheduleImage from "../assets/stats.webp";
import { IoMdArrowRoundForward } from "react-icons/io";

const ScheduleSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24">
        {/* links  */}
        <div className="w-full md:w-1/2">
          <img
            src={scheduleImage}
            alt="Schema! plaatje"
            className="w-full h-auto"
          />
        </div>

        {/* rechts */}
        <div className="md:w-1/2 w-full">
          <p className="text-orange-500 font-semibold to uppercase">Schema</p>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mt-4 mb-6">
            Maak je bedrijf efficiënter met onze slimme schema's
          </h2>
          <p>
            {" "}
            Neem de controle over je tijd en geef je productiviteit een boost!
            Plan je pauzes beter zodat je tussendoor naar de supermarkt kan voor
            een frikandellenbroodje.{" "}
          </p>

          <a
            href="#"
            className="text-blue-500 font-semibold flex items-center gap-2 hover:gap-4 transition-all"
          >
            Verken de schema's
            <IoMdArrowRoundForward className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
