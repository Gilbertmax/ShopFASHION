import { motion } from 'framer-motion';

const posts = [
  {
    id: 1,
    title: 'Tendencias Primavera 2024',
    excerpt: 'Descubre las últimas tendencias...',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80',
    date: '2024-03-15'
  },
  // More posts...
];

export default function BlogSection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold mb-8"
        >
          Blog de Moda
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="font-semibold text-xl mb-2">{post.title}</h3>
                <p className="text-gray-600">{post.excerpt}</p>
                <time className="text-sm text-gray-500 mt-4 block">
                  {new Date(post.date).toLocaleDateString()}
                </time>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}