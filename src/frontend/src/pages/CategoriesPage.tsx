import CategoryGrid from '../components/CategoryGrid';

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">All Categories</h1>
      </div>
      <CategoryGrid />
    </div>
  );
}
