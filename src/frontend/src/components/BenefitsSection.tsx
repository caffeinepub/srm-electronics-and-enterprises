import { DollarSign, Star, CreditCard, Users } from 'lucide-react';

const benefits = [
  { icon: DollarSign, text: 'Good price, good service' },
  { icon: Star, text: 'Excellent products' },
  { icon: CreditCard, text: 'All Finserv options available' },
  { icon: Users, text: 'Friendly sales executives' },
];

export default function BenefitsSection() {
  return (
    <div className="px-4 py-6 bg-gray-50">
      <h2 className="text-xl font-bold mb-4">Why Shop at SRM?</h2>
      <div className="grid grid-cols-2 gap-4">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center text-center"
          >
            <div className="bg-yellow-100 rounded-full p-3 mb-3">
              <benefit.icon className="h-6 w-6 text-yellow-600" />
            </div>
            <p className="text-sm font-medium">{benefit.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
