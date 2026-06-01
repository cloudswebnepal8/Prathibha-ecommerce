import { useState } from "react";
import { PRODUCTS, type Product } from "../../constant/HeroLink";

const CATEGORIES = [
  "all",
  "fitness",
  "fashion",
  "electronics",
  "home",
];

interface Props {
  onAddToCart: (product: Product) => void;
}

export default function HeroSection({ onAddToCart }: Props) {
  const [category, setCategory] = useState("all");

  // filter products in a simple way
  let filteredProducts = PRODUCTS;

  if (category !== "all") {
    filteredProducts = PRODUCTS.filter((p) => {
      return p.category === category;
    });
  }

  return (
    <section className="py-8 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">

        <div className="flex flex-col lg:flex-row gap-6">

          {/* CATEGORY SECTION */}
          <div className="lg:w-64 w-full bg-white rounded-2xl shadow-md p-5">

            <h2 className="text-xl font-bold mb-4">
              Categories
            </h2>

            <div className="flex lg:flex-col gap-3 overflow-x-auto">

              {CATEGORIES.map((item) => {
                return (
                  <button
                    key={item}
                    onClick={() => setCategory(item)}
                    className={
                      category === item
                        ? "px-4 py-2 rounded-xl bg-blue-600 text-white"
                        : "px-4 py-2 rounded-xl bg-gray-100"
                    }
                  >
                    {item}
                  </button>
                );
              })}

            </div>

          </div>

          {/* PRODUCTS SECTION */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

            {filteredProducts.map((product) => {
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl shadow-md overflow-hidden"
                >

                  {/* IMAGE */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-52 w-full object-cover"
                  />

                  {/* INFO */}
                  <div className="p-4">

                    <h3 className="font-bold text-lg">
                      {product.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {product.category}
                    </p>

                    <div className="flex justify-between mt-2">
                      <span className="font-bold text-blue-600">
                        ₹{product.price}
                      </span>

                      <span className="text-yellow-500">
                        ⭐ {product.rating}
                      </span>
                    </div>

                    {/* ADD BUTTON */}
                    <button
                      onClick={() => onAddToCart(product)}
                      className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl"
                    >
                      Add to Cart
                    </button>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}