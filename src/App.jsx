import React from "react";
import ProductCard from "./Product";


const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-8 font-sans">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 text-center">
        Product Listing
      </h1>
      <div className="flex flex-wrap items-center justify-center gap-6">
        <ProductCard
          productName="Mechanical Keyboard"
          price={129.99}
          stockStatus="In Stock"
        />
        <ProductCard
          productName="Wireless Mouse"
          price={49.50}
          stockStatus="Out of Stock"
        />
        <ProductCard
          productName="Gaming Headset"
          price={89.99}
          stockStatus="In Stock"
        />
      </div>
    </div>
  );
};

export default App;