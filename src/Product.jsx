import React, { useState } from "react";
import { ShoppingCart, CheckCircle } from "lucide-react";

const ProductCard = ({ productName, price, stockStatus }) => {
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const stockColor =
    stockStatus === "In Stock" ? "text-green-500" : "text-red-500";
  const stockText = stockStatus === "In Stock" ? "In Stock" : "Out of Stock";

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 m-4 w-72 flex flex-col items-center justify-between transition-transform transform hover:scale-105 border border-gray-200">
      <h3 className="text-xl font-semibold mb-2 text-center text-gray-800">
        {productName}
      </h3>

      <p className="text-2xl font-bold mb-4 text-center text-indigo-600">
        ${price.toFixed(2)}
      </p>

      <div
        className={`flex items-center space-x-2 font-medium text-lg text-center ${stockColor}`}
      >
        {stockStatus === "In Stock" ? (
          <CheckCircle size={20} className="text-green-500" />
        ) : (
          <div className="w-5 h-5" /> 
        )}
        <span>{stockText}</span>
      </div>

      <button
        onClick={handleAddToCart}
        disabled={stockStatus !== "In Stock"}
        className={`mt-4 w-full py-2 px-4 rounded-full font-bold text-white transition-colors duration-300
          ${
            stockStatus === "In Stock"
              ? addedToCart
                ? "bg-green-600 hover:bg-green-700"
                : "bg-blue-600 hover:bg-blue-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
      >
        <div className="flex items-center justify-center space-x-2">
          {addedToCart ? (
            <>
              <CheckCircle size={18} />
              <span>Added!</span>
            </>
          ) : (
            <>
              <ShoppingCart size={18} />
              <span>Add to Cart</span>
            </>
          )}
        </div>
      </button>
    </div>
  );
};

export default ProductCard;
