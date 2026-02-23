import { Phone, MessageCircle, MapPin, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const reviews = [
  'Good price good service excellent products Good sales executives.',
  'Good products all finserv available.',
  'Good place to shopping.',
];

export default function StoreInfoPage() {
  const handleCall = () => {
    window.location.href = 'tel:07406066669';
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/917406066669', '_blank');
  };

  const handleDirections = () => {
    window.open('https://www.google.com/maps/search/?api=1&query=2W2Q+727,+Nehru+Extension,+Malur,+Karnataka+563130', '_blank');
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="w-full">
        <img
          src="/assets/generated/store-banner.dim_1200x400.png"
          alt="SRM Electronics Store"
          className="w-full h-48 object-cover"
        />
      </div>

      <div className="px-4 py-6 max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">SRM Electronics and Enterprises</h1>
          <div className="flex items-center gap-2 mb-2">
            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
            <span className="font-semibold">4.4</span>
            <span className="text-muted-foreground">(89 reviews)</span>
          </div>
          <p className="text-muted-foreground">Open · Closes 8 pm</p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <Button
            onClick={handleCall}
            className="bg-yellow-500 hover:bg-yellow-600 flex flex-col items-center py-6"
          >
            <Phone className="h-5 w-5 mb-1" />
            <span className="text-xs">Call Now</span>
          </Button>
          <Button
            onClick={handleWhatsApp}
            className="bg-green-500 hover:bg-green-600 flex flex-col items-center py-6"
          >
            <MessageCircle className="h-5 w-5 mb-1" />
            <span className="text-xs">WhatsApp</span>
          </Button>
          <Button
            onClick={handleDirections}
            className="bg-blue-500 hover:bg-blue-600 flex flex-col items-center py-6"
          >
            <MapPin className="h-5 w-5 mb-1" />
            <span className="text-xs">Directions</span>
          </Button>
        </div>

        <Card className="mb-6">
          <CardContent className="p-4">
            <h2 className="font-semibold mb-2">Address</h2>
            <p className="text-sm text-muted-foreground">
              2W2Q+727, Nehru Extension, Malur, Karnataka 563130
            </p>
            <div className="mt-4 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.5!2d78.04!3d13.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDIxJzAwLjAiTiA3OMKwMDInMjQuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardContent className="p-4">
            <h2 className="font-semibold mb-2">Contact</h2>
            <p className="text-sm text-muted-foreground">Phone: 074060 66669</p>
          </CardContent>
        </Card>

        <div>
          <h2 className="font-semibold mb-4">Customer Reviews</h2>
          <div className="space-y-3">
            {reviews.map((review, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-sm">{review}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
