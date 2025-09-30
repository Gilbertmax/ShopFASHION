import React, { useState } from 'react';
import { Mail, X } from 'lucide-react';

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(true);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full relative overflow-hidden">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-2 top-2 p-2 hover:bg-gray-100 rounded-full"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-6">
          <div className="flex items-center justify-center mb-4">
            <Mail className="h-8 w-8 text-gray-900" />
          </div>
          <h3 className="text-2xl font-bold text-center mb-2">
            ¡10% de descuento en tu primera compra!
          </h3>
          <p className="text-gray-600 text-center mb-6">
            Suscríbete a nuestra newsletter y recibe un código de descuento para tu primera compra.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Suscribirse
            </button>
          </form>

          <p className="text-xs text-gray-500 text-center mt-4">
            Al suscribirte, aceptas recibir emails de marketing. Puedes darte de baja en cualquier momento.
          </p>
        </div>
      </div>
    </div>
  );
}