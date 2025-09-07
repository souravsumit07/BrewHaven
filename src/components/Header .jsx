import React, { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-amber-900 text-amber-50 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <i className="fas fa-mug-hot text-amber-200 text-2xl mr-2"></i>
          <h1 className="text-2xl font-bold">Brew Haven</h1>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-amber-50"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className={`fas ${isMenuOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
        </button>

        {/* Navigation */}
        <nav
          className={`${isMenuOpen ? "block" : "hidden"} md:block absolute md:static top-16 left-0 w-full md:w-auto bg-amber-900 md:bg-transparent px-4 md:px-0 py-4 md:py-0`}
        >
          <ul className="flex flex-col md:flex-row md:space-x-8">
            {["Home", "Menu", "About", "Contact"].map((item) => (
              <li key={item} className="my-2 md:my-0">
                <a
                  href={`#${item.toLowerCase()}`}
                  className="block py-2 px-4 hover:bg-amber-800 rounded transition duration-300"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
