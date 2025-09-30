import { X, ShoppingBag, Trash2 } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 w-full sm:w-96 h-full bg-white z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-4 border-b flex items-center justify-between">
            <div className="flex items-center">
              <ShoppingBag className="h-6 w-6 text-gray-900 mr-2" />
              <h2 className="text-xl font-semibold">Carrito (3)</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Sample Cart Item */}
            <div className="flex items-center space-x-4">
              <img
                src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80"
                alt="Product"
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-medium">Vestido Floral</h3>
                <p className="text-sm text-gray-500">Talla: M</p>
                <div className="flex items-center mt-1">
                  <button className="w-6 h-6 border rounded-full">-</button>
                  <span className="mx-2">1</span>
                  <button className="w-6 h-6 border rounded-full">+</button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">$89.99</p>
                <button className="text-red-500 p-1">
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t p-4 space-y-4">
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>€269.97</span>
            </div>
            <button className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800">
              Finalizar Compra
            </button>
          </div>
        </div>
      </div>
    </>
  );
}