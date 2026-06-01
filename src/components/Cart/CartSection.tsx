import type { CartItem, Product } from "../../constant/HeroLink";

interface CartSectionProps {
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (id: number) => void;
}

export default function CartSection({
  cart,
  onAddToCart,
  onRemoveFromCart,
}: CartSectionProps) {

  // simple total counter 
  let totalItems = 0;

  for (let i = 0; i < cart.length; i++) {
    totalItems += cart[i].quantity;
  }

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        <div className="bg-gray-100 rounded-2xl p-6">

          <h2 className="text-2xl font-bold mb-2">
            Shopping Cart
          </h2>

          <p className="text-gray-600 mb-6">
            Total Items: {totalItems}
          </p>

          {/* empty cart */}
          {cart.length === 0 ? (
            <p className="text-gray-500">
              No products added yet
            </p>
          ) : (
            <div>

              {cart.map((item) => {
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-white p-4 mb-4 rounded-xl"
                  >

                    {/* LEFT SIDE */}
                    <div className="flex items-center gap-4">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover"
                      />

                      <div>
                        <h3 className="font-semibold">
                          {item.name}
                        </h3>

                        <p>₹{item.price}</p>

                        <p>
                          Qty: {item.quantity}
                        </p>
                      </div>

                    </div>

                    {/* RIGHT SIDE BUTTONS */}
                    <div className="flex items-center gap-3">

                      <button
                        onClick={() =>
                          onRemoveFromCart(item.id)
                        }
                        className="bg-red-500 text-white px-3 py-1"
                      >
                        -
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          onAddToCart(item)
                        }
                        className="bg-green-500 text-white px-3 py-1"
                      >
                        +
                      </button>

                    </div>

                  </div>
                );
              })}

            </div>
          )}

        </div>

      </div>
    </section>
  );
}