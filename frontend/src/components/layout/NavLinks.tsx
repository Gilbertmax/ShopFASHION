import React from 'react';

const categories = ['Mujer', 'Hombre', 'Niños', 'Accesorios'];

export default function NavLinks() {
  return (
    <div className="flex items-center space-x-8">
      {categories.map((category) => (
        <a
          key={category}
          href={`#${category.toLowerCase()}`}
          className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
        >
          {category}
        </a>
      ))}
    </div>
  );
}