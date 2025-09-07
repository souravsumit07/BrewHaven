import React, { useState, useEffect } from "react";
import MenuItem from "./MenuItem"; // ✅ Import MenuItem component

const Menu = () => {
  const [coffees, setCoffees] = useState([]);

  useEffect(() => {

    const coffeeData = [
      {
        id: 1,
        name: "Espresso",
        description: "Strong and bold classic espresso",
        price: "$3.50",
        image:
          "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
      },
    {
    id: 2,
    name: "Cappuccino",
    description: "Perfect balance of espresso, steamed milk, and foam",
    price: "$4.25",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
  },
      {
        id: 3,
        name: "Latte",
        description: "Smooth and creamy espresso with steamed milk",
        price: "$4.50",
        image:
          "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
      },
      {
        id: 4,
        name: "Mocha",
        description: "Espresso with chocolate and steamed milk",
        price: "$4.75",
        image:
          "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
      },
      {
        id: 5,
        name: "Cold Brew",
        description: "Smooth cold brewed coffee served over ice",
        price: "$4.50",
        image:
          "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
      },
      {
        id: 6,
        name: "Iced Coffee",
        description: "Chilled coffee with your choice of milk",
        price: "$3.75",
        image:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
      },
    ];
    setCoffees(coffeeData);
  }, []);

  return (
    <section id="menu" className="py-16 bg-amber-50">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900">
            Our Coffee Menu
          </h2>
          <div className="w-20 h-1 bg-amber-600 mx-auto mt-4"></div>
          <p className="text-amber-600 mt-4 max-w-2xl mx-auto">
            Discover our carefully crafted coffee selections made from premium
            quality beans.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coffees.map((coffee) => (
            <MenuItem
              key={coffee.id}
              name={coffee.name}
              description={coffee.description}
              price={coffee.price}
              image={coffee.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
