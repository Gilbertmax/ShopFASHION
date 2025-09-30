import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, ShoppingBag, Truck, CreditCard, RotateCcw } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqCategories = [
    {
      icon: <ShoppingBag className="w-6 h-6" />,
      title: 'Productos',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Envíos',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: 'Pagos',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <RotateCcw className="w-6 h-6" />,
      title: 'Devoluciones',
      color: 'from-purple-500 to-violet-500'
    }
  ];

  const faqs = [
    {
      category: 'Productos',
      question: '¿Qué tallas tienen disponibles?',
      answer: 'Tenemos tallas desde XS hasta XXL en la mayoría de nuestros productos. Cada producto muestra las tallas disponibles en su página. Si no encuentras tu talla, contáctanos y te ayudaremos a encontrarla.'
    },
    {
      category: 'Productos',
      question: '¿Los colores son exactos a las fotos?',
      answer: 'Hacemos todo lo posible para que las fotos sean fieles a los colores reales. Sin embargo, los colores pueden variar ligeramente debido a la configuración de pantalla. Si tienes dudas, contáctanos antes de comprar.'
    },
    {
      category: 'Envíos',
      question: '¿Cuánto tiempo tarda el envío?',
      answer: 'Los envíos estándar tardan entre 3-5 días laborables. Los envíos express llegan en 24-48 horas. Los tiempos pueden variar según la ubicación y la temporada.'
    },
    {
      category: 'Envíos',
      question: '¿Hacen envíos internacionales?',
      answer: 'Sí, enviamos a toda Europa. Los envíos internacionales tardan entre 5-10 días laborables. Los gastos de envío se calculan automáticamente según el destino.'
    },
    {
      category: 'Pagos',
      question: '¿Qué métodos de pago aceptan?',
      answer: 'Aceptamos tarjetas de crédito/débito (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay y transferencia bancaria. Todos los pagos son seguros y encriptados.'
    },
    {
      category: 'Pagos',
      question: '¿Es seguro comprar en su tienda?',
      answer: 'Absolutamente. Utilizamos certificados SSL y cumplimos con todas las normativas de seguridad de pagos. Tus datos están protegidos y nunca los compartimos con terceros.'
    },
    {
      category: 'Devoluciones',
      question: '¿Puedo devolver un producto?',
      answer: 'Sí, tienes 30 días para devolver cualquier producto en perfecto estado. Los gastos de devolución corren por tu cuenta, excepto si el producto tiene defectos de fabricación.'
    },
    {
      category: 'Devoluciones',
      question: '¿Cómo proceso una devolución?',
      answer: 'Contacta con nuestro servicio al cliente indicando el número de pedido y el motivo de la devolución. Te enviaremos una etiqueta de devolución y las instrucciones para el proceso.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <HelpCircle className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Preguntas Frecuentes
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Encuentra respuestas a las preguntas más comunes sobre nuestros 
              productos, envíos, pagos y servicios.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          >
            {faqCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-gradient-to-r ${category.color} rounded-xl p-6 text-center text-white hover:scale-105 transition-transform duration-300`}
              >
                <div className="flex justify-center mb-3">
                  {category.icon}
                </div>
                <h3 className="font-semibold">{category.title}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center space-x-4">
                    <span className="text-sm font-medium text-pink-600 bg-pink-100 px-3 py-1 rounded-full">
                      {faq.category}
                    </span>
                    <span className="text-lg font-semibold text-gray-900">
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4">
                        <p className="text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-8 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">
              ¿No encuentras tu respuesta?
            </h2>
            <p className="text-xl text-pink-100 mb-6">
              Nuestro equipo de atención al cliente está aquí para ayudarte
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-pink-600 px-6 py-3 rounded-lg font-semibold hover:bg-pink-50 transition-colors duration-300">
                Contactar por Email
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition-colors duration-300">
                Chat en Vivo
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
