// Shared menu data reusing Gallery.jsx photography across Menu, MomentsAtMwaki, and FeedbackPage
export const MENU_CATEGORIES = ['All', 'Signature Plates', 'Craft Cocktails', 'Desserts'];

export const MENU_ITEMS = [
  {
    title: 'Prawn Ghee Roast',
    category: 'Signature Plates',
    desc: 'Succulent prawns slow-roasted in clarified butter with Byadagi chilies and coastal spices.',
    price: '₹850',
    image:
      'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'The Smoked Old Fashioned',
    category: 'Craft Cocktails',
    desc: 'Bourbon, angostura bitters, orange peel, theatrically smoked with hickory wood.',
    price: '₹750',
    image:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Global Tapas Platter',
    category: 'Signature Plates',
    desc: 'A curated selection of Mediterranean olives, artisanal cheeses, and cured meats.',
    price: '₹1200',
    image:
      'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: "Chef's Special Dim Sum",
    category: 'Signature Plates',
    desc: 'Truffle and edamame dumplings wrapped in a translucent crystal shell.',
    price: '₹650',
    image:
      'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Mwaki Signature Dessert',
    category: 'Desserts',
    desc: 'Dark chocolate dome filled with passion fruit mousse, melted tableside with hot caramel.',
    price: '₹900',
    image:
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Amber Glow Cocktail',
    category: 'Craft Cocktails',
    desc: 'Gin infused with saffron, elderflower liqueur, and a splash of citrus, topped with gold leaf.',
    price: '₹800',
    image:
      'https://images.unsplash.com/photo-1574096079513-d8259312b785?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
];

export const getDishByTitle = (title) =>
  MENU_ITEMS.find((item) => item.title === title) || MENU_ITEMS[0];
