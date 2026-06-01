import { useState } from "react";
import { RiShoppingCartLine, RiGiftLine } from "react-icons/ri";
import { BsCurrencyDollar } from "react-icons/bs";

import ResponsiveMenu from "./ResponsiveMenu";
import { CURRENCY_SYMBOL } from "../index";
import { NAV_LINKS } from "../../constant/NavLinks";

interface Props {
  cartCount: number;
  cartTotal: number;
}

export default function Navbar({ cartCount, cartTotal }: Props) {
  const [open, setOpen] = useState(false);

  // simple toggle function (beginner style)
  const toggleMenu = () => {
    if (open === true) {
      setOpen(false);
    } else {
      setOpen(true);
    }
  };

  
  const formattedTotal = cartTotal;

  return (
    <nav className="bg-blue-600 w-full sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4">

        <div className="flex justify-between items-center h-16">

          {/* LEFT */}
          <div className="flex items-center gap-3 text-white">

            <button className="relative">
              <RiShoppingCartLine size={26} />

              {/* show cart count only if > 0 */}
              {cartCount > 0 ? (
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              ) : null}

            </button>

            <h1 className="font-bold uppercase tracking-wide">
              Shop Now
            </h1>
          </div>

          {/* LINKS */}
          <div className="hidden md:flex gap-6 text-white">

            {NAV_LINKS.map((item) => {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="hover:underline"
                >
                  {item.label}
                </a>
              );
            })}

          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3 text-white">

            <RiGiftLine size={22} />

            <div className="bg-red-500 w-8 h-8 flex items-center justify-center rounded-full font-bold">
              {CURRENCY_SYMBOL}
            </div>

            <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full">
              <BsCurrencyDollar />

              <span className="font-semibold">
                {formattedTotal}
              </span>
            </div>

            <ResponsiveMenu
              isOpen={open}
              onToggle={toggleMenu}
              onClose={() => setOpen(false)}
            />

          </div>

        </div>
      </div>
    </nav>
  );
}