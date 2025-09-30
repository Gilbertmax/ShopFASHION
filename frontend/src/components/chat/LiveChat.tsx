import React, { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 bg-gray-900 text-white p-4 rounded-full shadow-lg hover:bg-gray-800 transition-colors"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 w-96 bg-white rounded-lg shadow-xl z-50">
          <div className="p-4 border-b flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Atención al Cliente</h3>
              <p className="text-sm text-gray-500">Normalmente responde en 5 minutos</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="h-96 p-4 overflow-y-auto">
            {/* Sample message */}
            <div className="flex flex-col space-y-2">
              <div className="bg-gray-100 p-3 rounded-lg max-w-[80%] self-start">
                <p className="text-sm">¡Hola! ¿En qué puedo ayudarte?</p>
                <span className="text-xs text-gray-500 mt-1">10:30 AM</span>
              </div>
            </div>
          </div>

          <div className="p-4 border-t">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Handle message send
                setMessage('');
              }}
              className="flex items-center space-x-2"
            >
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escribe tu mensaje..."
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
              <button
                type="submit"
                className="p-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}