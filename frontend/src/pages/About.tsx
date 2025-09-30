import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Award, Truck } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: <Heart className="w-8 h-8 text-pink-500" />,
      title: 'Pasión por la Moda',
      description: 'Creamos prendas que expresan tu personalidad única y te hacen sentir especial.'
    },
    {
      icon: <Users className="w-8 h-8 text-blue-500" />,
      title: 'Comunidad',
      description: 'Formamos parte de una comunidad global de amantes de la moda y el estilo.'
    },
    {
      icon: <Award className="w-8 h-8 text-yellow-500" />,
      title: 'Calidad Premium',
      description: 'Solo trabajamos con materiales de la más alta calidad y diseño excepcional.'
    },
    {
      icon: <Truck className="w-8 h-8 text-green-500" />,
      title: 'Envío Rápido',
      description: 'Recibe tus pedidos en tiempo récord con nuestro servicio de envío express.'
    }
  ];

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
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Sobre Nosotros
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Somos una marca de moda comprometida con la excelencia, la sostenibilidad 
              y la expresión personal a través de la ropa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Nuestra Historia
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Fundada en 2020, nuestra marca nació de la pasión por crear moda 
                sostenible y accesible. Comenzamos como un pequeño taller familiar 
                y hoy somos una comunidad global de diseñadores, artesanos y amantes 
                de la moda.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Creemos que la moda debe ser una expresión de individualidad, 
                no una imposición de tendencias. Cada pieza que creamos cuenta 
                una historia y está diseñada para durar.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-8">
              <div className="text-center">
                <div className="text-6xl font-bold text-pink-500 mb-2">3+</div>
                <div className="text-xl text-gray-700 mb-4">Años de Experiencia</div>
                <div className="text-6xl font-bold text-purple-500 mb-2">10K+</div>
                <div className="text-xl text-gray-700">Clientes Satisfechos</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Nuestro Equipo
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conoce a las personas apasionadas que hacen posible nuestra visión
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Ana García',
                role: 'Directora Creativa',
                image: '/images/team-ana.jpg',
                description: 'Diseñadora con más de 10 años de experiencia en moda sostenible.'
              },
              {
                name: 'Carlos López',
                role: 'Director de Operaciones',
                image: '/images/team-carlos.jpg',
                description: 'Especialista en logística y cadena de suministro sostenible.'
              },
              {
                name: 'María Rodríguez',
                role: 'Directora de Marketing',
                image: '/images/team-maria.jpg',
                description: 'Experta en branding y comunicación digital en el sector moda.'
              }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-700">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-pink-500 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-pink-500 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Únete a Nuestra Comunidad
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
              Descubre las últimas tendencias, recibe ofertas exclusivas y forma 
              parte de una comunidad que ama la moda sostenible.
            </p>
            <button className="bg-white text-pink-600 px-8 py-3 rounded-full font-semibold hover:bg-pink-50 transition-colors duration-300">
              Suscribirse al Newsletter
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
