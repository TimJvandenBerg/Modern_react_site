import React from "react";
import { BiTime } from "react-icons/bi";
import { BsStack } from "react-icons/bs";
import { FiSettings } from "react-icons/fi";
import { HiLightBulb } from "react-icons/hi";

const services = [
  {
    icon: <BsStack className="w-8 h-8 text-indigo-600" />,
    title: "Web Design",
    description:
      "1 voor allen, allen voor 1 Wij staan altijd voor u klaar, behalve 's nachts.",
    link: "#learn-more",
  },
  {
    icon: <HiLightBulb className="w-8 h-8 text-amber-400" />,
    title: "Ad-Creatives",
    description: "Creatief zijn zit in ons bloed, na een te hoog cholesterol.",
    link: "#learn-more",
  },
  {
    icon: <FiSettings className="w-8 h-8 text-red-400" />,
    title: "Automation",
    description:
      "Automatisch gaat de zon op, dit doen wij ook, maar dan op een website.",
    link: "#learn-more",
  },
  {
    icon: <BiTime className="w-8 h-8 text-cyan-400" />,
    title: "Infographics",
    description: "Niks wat de Infograph zei, kon haar overtuigen.",
    link: "#learn-more",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-20 container mx-auto px-4 sm:px-6 lg:px-8">
      <div
        className="flex flex-col md:flex-row justify-between items-center gap-12 lg:gap-24"
        id="services"
      >
        {/* header */}
        <div className="md:w-1/3 w-full">
          <h2 className="text-3xl font-bold md:text-4xl mb-6 md:w-4/5">
            De toekomst van ondersteuning
          </h2>
          <p className="text-lg text-gray-600 mb-4 md:w-4/5">
            Praat over je doelen en hoe je ze wilt bereiken. We zullen je helpen
            om te groeien.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center"></div>
              <div className="w-2.5 h--2.5 rounded-full bg-indigo-600"></div>
              <span className="text-gray-600">UX notepad ontwerpen</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center"></div>
              <div className="w-2.5 h--2.5 rounded-full bg-indigo-600"></div>
              <span className="text-gray-600">Ontwikkelaars jargon</span>
            </div>
          </div>
          <button className="mt-8 bg-indigo-600 text-white px-8 py-3 cursor-pointer rounded-full hover:bg-indigo-700 transition-colors">
            Begin hier
          </button>
        </div>

        {/* services cards*/}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white max-w-72 cursor-pointer rounded 2xl p-6 hover:hover:scale-105 shadow-xl transition-all duration-300"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <a
                href={service.link}
                className="text-indigo-600 font-medium hover:underline hover:text-indigo-700 transition-colors"
              >
                Lees meer
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
