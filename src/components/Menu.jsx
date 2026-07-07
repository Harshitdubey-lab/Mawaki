import React from 'react';
import { motion } from 'framer-motion';

const Menu = () => {
  const menuItems = [
    {
      title: "Prawn Ghee Roast",
      desc: "Succulent prawns slow-roasted in clarified butter with Byadagi chilies and coastal spices.",
      price: "₹850"
    },
    {
      title: "The Smoked Old Fashioned",
      desc: "Bourbon, angostura bitters, orange peel, theatrically smoked with hickory wood.",
      price: "₹750"
    },
    {
      title: "Global Tapas Platter",
      desc: "A curated selection of Mediterranean olives, artisanal cheeses, and cured meats.",
      price: "₹1200"
    },
    {
      title: "Chef's Special Dim Sum",
      desc: "Truffle and edamame dumplings wrapped in a translucent crystal shell.",
      price: "₹650"
    },
    {
      title: "Mwaki Signature Dessert",
      desc: "Dark chocolate dome filled with passion fruit mousse, melted tableside with hot caramel.",
      price: "₹900"
    },
    {
      title: "Amber Glow Cocktail",
      desc: "Gin infused with saffron, elderflower liqueur, and a splash of citrus, topped with gold leaf.",
      price: "₹800"
    }
  ];

  return (
    <section id="menu" className="py-24 bg-charcoal-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-amber-500 mb-4">Signature</h2>
          <h3 className="text-4xl md:text-5xl font-serif">Curated Masterpieces</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-panel p-8 group hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all duration-500 transform translate-x-1/2 -translate-y-1/2"></div>
              
              <div className="flex justify-between items-start mb-4 relative z-10">
                <h4 className="text-xl font-serif font-medium text-white group-hover:text-amber-400 transition-colors">{item.title}</h4>
                <span className="text-amber-500 font-medium ml-4">{item.price}</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed relative z-10">{item.desc}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#" className="inline-block border border-amber-600/50 text-amber-500 hover:bg-amber-600/10 px-8 py-3 rounded-lg text-sm tracking-wider uppercase transition-colors">
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;
