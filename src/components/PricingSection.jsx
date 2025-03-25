import React from "react";

const PricingSection = () => {
  const [productCount, setProductCount] = React.useState(1);

  const starterPrice = Math.round((4000 * productCount) / 50);
  const businessPrice = Math.round((7500 * productCount) / 50);

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Prijzen
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* start plan */}
          <div className="bg-white rounded-lg shadow-lg">
            <h3 className="text-xl text-gray-600 mb-4">Starter</h3>
            <p className="text-3xl font-bold mb-6">€{starterPrice} p/m</p>
          </div>

          {/* bussines plan */}
          <div className="bg-white rounded-lg shadow-lg">
            <h3 className="text-xl text-gray-600 mb-4">Bedrijf</h3>
            <p className="text-3xl font-bold mb-6">€{businessPrice} p/m</p>
          </div>
        </div>

        <div>
          <p className="text-center text-gray-600">{productCount} products</p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm text-gray-600">1</span>
            <input
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              type="range"
              min="1"
              max="50"
              value={productCount}
              onChange={(e) => setProductCount(parseInt(e.target.value))}
            />
            <span className="text-xs sm:text-sm text-gray-600">50</span>
          </div>
        </div>

        <div className="relative px-4"></div>

        <div className="text-center mt-12">
          <p className="text-xl text-gray-600 mb-4">Klaar om te beginnen?</p>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition duration-200 cursor-pointer">
            Start nu
          </button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
