import React from 'react';
import { Star, ThumbsUp, Image as ImageIcon } from 'lucide-react';

interface Review {
  id: number;
  user: string;
  rating: number;
  date: string;
  comment: string;
  images?: string[];
  helpful: number;
  verified: boolean;
}

const reviews: Review[] = [
  {
    id: 1,
    user: 'María G.',
    rating: 5,
    date: '2024-02-15',
    comment: 'Excelente calidad y el tallaje es perfecto. Muy contenta con la compra.',
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80',
    ],
    helpful: 12,
    verified: true,
  },
  // Add more reviews...
];

export default function ProductReviews() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <h3 className="text-2xl font-bold mb-6">Opiniones de Clientes</h3>

      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < review.rating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  {review.verified && (
                    <span className="ml-2 text-sm text-green-600 font-medium">
                      Compra verificada
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {review.user} • {new Date(review.date).toLocaleDateString()}
                </p>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{review.comment}</p>

            {review.images && review.images.length > 0 && (
              <div className="flex space-x-2 mb-4">
                {review.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Review ${index + 1}`}
                    className="w-20 h-20 object-cover rounded"
                  />
                ))}
              </div>
            )}

            <div className="flex items-center justify-between text-sm text-gray-500">
              <button className="flex items-center hover:text-gray-700">
                <ThumbsUp className="h-4 w-4 mr-1" />
                Útil ({review.helpful})
              </button>
              <button className="flex items-center hover:text-gray-700">
                <ImageIcon className="h-4 w-4 mr-1" />
                Subir foto
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}