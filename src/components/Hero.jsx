import React from "react";
import heroImage from "../assets/hero-image.png";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";

const Hero = () => {
  return (
    <section className="container  mx-auto flex flex-col md:flex-row justify-between items-center pt-44 pb-6 px-4 sm:px-6 lg:px-8">
      {/* Linker Col */}
      <div className="w-full md:w1/2 space-y-8">
        {/* Sterren badge */}
        <motion.div
          variants={fadeIn("right", 0.2)}
          initial="hidden"
          whileInView="show"
        >
          <div className="flex items-center gap-2 bg-gray-50 w-fit px-4 py-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer group">
            <span className="text-blue-600 group-hover:text-amber-300 group-hover:scale-110 transition-transform">
              *
            </span>
            <span className="text-sm font-medium">
              Werk aan je marketing jargon
            </span>
          </div>
        </motion.div>
        {/* Heading */}
        <motion.h1
          variants={textVariant(0.3)}
          initial="hidden"
          whileInView="show"
          className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
        >
          <span className="inline-block ml-2 animate-pulse">⏰</span>
          Leer alles over marketing en nog meer
          <span className="text-blue-600 inline-block relative">
            gebakken lucht
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-200/60"></span>
          </span>
        </motion.h1>
        {/* Subheading */}
        <motion.p
          variants={fadeIn("up", 0.4)}
          initial="hidden"
          whileInView="show"
          className="text-lg md:text-xl text-gray-600 max-w-xl"
        >
          Ontdek de wereld van marketing en leer hoe je ziel kan verkopen aan de
          hoogste bieder.
        </motion.p>
        {/* E-mail */}
        <motion.div
          variants={fadeIn("up", 0.5)}
          initial="hidden"
          whileInView="show"
          className="flex items-center gap-4 max-w-md"
        >
          <input
            type="email"
            placeholder="E-mail"
            className="flex-1 px-6 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all "
          />
          {/* Button */}
          <button className="bg-blue-600 text-white px-8 py-4  rounded-xl  hover:bg-blue-700 cursor-pointer transition-all hover:shadow-lg hover:shadow-blue-300">
            →
          </button>
        </motion.div>
      </div>

      {/* Rechter Col */}
      <motion.div
        variants={fadeIn("left", 0.5)}
        initial="hidden"
        whileInView="show"
        className="w-full md:w1/2 mt-16 md:mt-0 pl:0 md:pl-12"
      >
        <div>
          <img
            src={heroImage}
            alt="Hero"
            className="rounded-lg relative z-10 hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
