import React from 'react';
import { User, Heart, Settings } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
}

const categories = ['Mujer', 'Hombre', 'Niños', 'Accesorios'];

export default function MobileMenu({ isOpen }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="lg:hidden bg-white border-t">
      <div className="px-4 py-2">
        <div className="space-y-1">
          {categories.map((category) => (
            <a
              key={category}
              href={`#${category.toLowerCase()}`}
              className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
            >
              {category}
            </a>
          ))}
        </div>

        <div className="border-t border-gray-200 mt-4 pt-4">
          <div className="space-y-1">
            <a href="#account" className="flex items-center px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
              <User className="h-5 w-5 mr-3" />
              Mi Cuenta
            </a>
            <a href="#wishlist" className="flex items-center px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
              <Heart className="h-5 w-5 mr-3" />
              Lista de Deseos
            </a>
            <a href="#settings" className="flex items-center px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
              <Settings className="h-5 w-5 mr-3" />
              Configuración
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}