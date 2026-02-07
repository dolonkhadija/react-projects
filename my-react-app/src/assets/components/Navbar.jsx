import React, { useState } from "react";
import { Link } from "react-router-dom";
import { LucideShoppingCart, User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchItem } from "../../features/ProductSlice";
import logo from "../../assets/imgs/SHOP.CO.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const searchItems = useSelector((state) => state.product.searchItems);
  const cartItems = useSelector((state) => state.cart.items);

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleUser = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="bg-white shadow-md">
      {/* Top Menu */}
      <div className="py-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center px-4 relative">
          <ul className="flex gap-4">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/faqs">FAQs</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>

          {/* User Dropdown */}
          {isOpen && (
            <ul className="flex flex-col absolute right-0 top-12 z-10 bg-zinc-50 p-4 gap-4 shadow">
              <li>
                <Link to="/signin">Sign In</Link>
              </li>
              <li>
                <Link to="/account">My Account</Link>
              </li>
            </ul>
          )}

          <User
            size={40}
            className="bg-gray-200 p-2 rounded cursor-pointer"
            onClick={handleUser}
          />
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="flex justify-between items-center container mx-auto py-4 px-4">
        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="SHOP.CO Logo" className="h-10 w-auto" />
        </Link>

        {/* Search */}
        <form className="w-1/2 hidden sm:block">
          <input
            type="text"
            placeholder="Search Product"
            className="bg-zinc-100 border border-zinc-200 rounded px-3 py-2 w-full"
            value={searchItems}
            onChange={(e) => dispatch(setSearchItem(e.target.value))}
          />
        </form>

        {/* Cart */}
        <div className="relative">
          <Link to="/cart">
            <LucideShoppingCart
              size={54}
              className="cursor-pointer bg-gray-100 px-3 py-2 rounded-full"
            />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-5 bg-slate-800 text-white text-sm rounded-full w-6 h-6 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
