import { motion } from 'framer-motion';
import { useState } from 'react';

const outfits = [
  {
    id: 1,
    name: 'Casual Chic',
    items: [
      { id: 1, name: 'Blazer Oversize', price: 89.99 },
      { id: 2, name: 'Jeans Mom Fit', price: 59.99 },
      { id: 3, name: 'Sneakers Blancos', price: 79.99 }
    ],
    image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80'
  },
  // More outfits...
];

export default function SuggestedOutfits() {
  const [activeOutfit, setActiveOutfit] = useState(0);

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold mb-8"
        >
          Outfits Sugeridos
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            key={activeOutfit}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative aspect-square"
          >
            <img
              src={outfits[activeOutfit].image}
              alt={outfits[activeOutfit].name}
              className="w-full h-full object-cover rounded-lg"
            />
          </motion.div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              {outfits[activeOutfit].name}
            </h3>
            <div className="space-y-4">
              {outfits[activeOutfit].items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex justify-between items-center"
                >
                  <span>{item.name}</span>
                  <span className="font-semibold">€{item.price}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}