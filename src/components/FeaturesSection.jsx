import React from "react";

const features = [
  {
    icon: "🔍",
    title: "Vind uit wat je nodig hebt",
    description:
      "We helpen je met het vinden van de de beste oplossing, al is die onjuist",
  },
  {
    icon: "⚙️",
    title: "Werk de details uit",
    description:
      "Commenucatie is key, we zorgen dat je altijd op de hoogte bent, ook op de noordpool",
  },
  {
    icon: "🚀",
    title: "We gaan snel aan het werk",
    description:
      "We gaan snel aan het werk, maar niet te snel, want dan gaat ten koste van onze 8x pauzes per dag",
  },
];

const FeaturesSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16" id="about">
      {/* Heading text */}
      <div>
        <h2 className="text-4xl font-bold text-center text-gray-800">
          Hoe kunnen we je bedrijf helpen?
        </h2>
        <p className="mt-2 text-lg text-center text-gray-600">
          Schrijf hier een korte tekst over hoe je bedrijf kan helpen. Graag erg
          sarcastisch.
        </p>
      </div>
      {/* Features box */}
      <div className="grid grid-cols-1 gap-8 mt-12 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col text-center items-center p-6"
          >
            <div
              className="w-24 h-24 rounded-full mb-6 flex items-center justify-center"
              style={{
                backgroundColor:
                  index === 0 ? "#F1EFFD" : index === 1 ? "#FEE7E7" : "#FFF3E4",
              }}
            >
              <div className="text-3xl">{feature.icon}</div>
            </div>
            <h3 className="text-2xl font-medium mb-3">{feature.title}</h3>
            <p className="mt-2 text-center text-gray-500">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
      {/* Button */}
      <div className="text-center mt-12">
        <button className="bg-blue-600 text-white cursor-pointer px-8 py-3 rounded-full font-medium hover:bg-blue-700 tranition colors relative z-10 ">
          Wordt een slaaf!
          <div className="absolute -z-10 w-full h-full rounded-full bg-blue-600/30 blur-xl top-0 left-0"></div>
        </button>
      </div>
    </section>
  );
};

export default FeaturesSection;
