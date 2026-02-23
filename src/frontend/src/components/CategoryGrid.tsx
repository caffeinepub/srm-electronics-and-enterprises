import { useNavigate } from '@tanstack/react-router';
import { Category } from '../backend';

const categories = [
  { id: 'ledTVs', label: 'LED TVs', image: '/assets/generated/category-led-tv.dim_300x300.png' },
  { id: 'refrigerators', label: 'Refrigerators', image: '/assets/generated/category-refrigerator.dim_300x300.png' },
  { id: 'washingMachines', label: 'Washing Machines', image: '/assets/generated/category-washing-machine.dim_300x300.png' },
  { id: 'mobilePhones', label: 'Mobile Phones', image: '/assets/generated/category-mobile.dim_300x300.png' },
  { id: 'laptopsTablets', label: 'Laptops & Tablets', image: '/assets/generated/category-laptop.dim_300x300.png' },
  { id: 'kitchenAppliances', label: 'Kitchen Appliances', image: '/assets/generated/category-kitchen.dim_300x300.png' },
  { id: 'audioHomeTheater', label: 'Audio & Home Theater', image: '/assets/generated/category-audio.dim_300x300.png' },
  { id: 'fansCoolers', label: 'Fans & Coolers', image: '/assets/generated/category-fan.dim_300x300.png' },
  { id: 'invertersBatteries', label: 'Inverters & Batteries', image: '/assets/generated/category-inverter.dim_300x300.png' },
  { id: 'accessoriesCables', label: 'Accessories & Cables', image: '/assets/generated/category-accessories.dim_300x300.png' },
];

export default function CategoryGrid() {
  const navigate = useNavigate();

  return (
    <div className="px-4 py-6">
      <h2 className="text-xl font-bold mb-4">Electronics Categories</h2>
      <div className="grid grid-cols-2 gap-4">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => navigate({ to: `/category/${category.id}` })}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="aspect-square">
              <img
                src={category.image}
                alt={category.label}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 text-center">
              <p className="font-semibold text-sm">{category.label}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
