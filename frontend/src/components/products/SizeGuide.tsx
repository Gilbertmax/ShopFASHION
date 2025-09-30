import React from 'react';
import { Ruler } from 'lucide-react';

export default function SizeGuide() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl mx-auto">
      <div className="flex items-center mb-4">
        <Ruler className="h-6 w-6 mr-2" />
        <h3 className="text-xl font-semibold">Guía de Tallas</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-2 border">Talla</th>
              <th className="px-4 py-2 border">Pecho (cm)</th>
              <th className="px-4 py-2 border">Cintura (cm)</th>
              <th className="px-4 py-2 border">Cadera (cm)</th>
            </tr>
          </thead>
          <tbody>
            {[
              { size: 'XS', chest: '82-85', waist: '63-66', hip: '89-92' },
              { size: 'S', chest: '86-89', waist: '67-70', hip: '93-96' },
              { size: 'M', chest: '90-93', waist: '71-74', hip: '97-100' },
              { size: 'L', chest: '94-97', waist: '75-78', hip: '101-104' },
              { size: 'XL', chest: '98-101', waist: '79-82', hip: '105-108' },
            ].map((row) => (
              <tr key={row.size} className="hover:bg-gray-50">
                <td className="px-4 py-2 border font-medium">{row.size}</td>
                <td className="px-4 py-2 border text-center">{row.chest}</td>
                <td className="px-4 py-2 border text-center">{row.waist}</td>
                <td className="px-4 py-2 border text-center">{row.hip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <h4 className="font-medium mb-2">Cómo medir:</h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>Pecho: Mide alrededor de la parte más ancha del pecho</li>
          <li>Cintura: Mide alrededor de la parte más estrecha de la cintura</li>
          <li>Cadera: Mide alrededor de la parte más ancha de la cadera</li>
        </ul>
      </div>
    </div>
  );
}