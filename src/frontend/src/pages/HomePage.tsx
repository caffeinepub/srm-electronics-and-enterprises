import SearchBar from '../components/SearchBar';
import BannerSlider from '../components/BannerSlider';
import CategoryGrid from '../components/CategoryGrid';
import DealsSection from '../components/DealsSection';
import BenefitsSection from '../components/BenefitsSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <SearchBar />
      <BannerSlider />
      <CategoryGrid />
      <DealsSection />
      <BenefitsSection />
      <footer className="bg-gray-50 border-t border-border py-6 px-4 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} SRM Electronics and Enterprises</p>
        <p className="mt-2">
          Built with ❤️ using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow-600 hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
