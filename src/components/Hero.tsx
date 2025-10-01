import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import heroImage1 from "@assets/generated_images/Green_Cisoka_Residence_aerial_view_24672ed1.png";
import heroImage2 from "@assets/generated_images/Modern_family_home_exterior_6fd7a49b.png";

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [heroImage1, heroImage2];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handlePromoClick = () => {
    console.log('Promo WhatsApp link clicked');
    window.open("https://wa.me/6285954578991?text=Halo%20GCR%2C%20saya%20tertarik%20promo%20September%20dan%20ingin%20survey.", "_blank");
  };

  const handleCicilanClick = () => {
    console.log('Cicilan button clicked - scrolling to kredit section');
    const element = document.getElementById('kredit');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="beranda" className="py-12 relative">
      <div className="container mx-auto px-4">
        <Card className="p-6 relative overflow-hidden">
          {/* Decorative background blobs */}
          <div className="absolute -top-10 -left-5 w-72 h-56 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute top-5 -right-3 w-64 h-48 bg-gradient-to-br from-primary/15 to-primary/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid lg:grid-cols-2 gap-8 items-center relative z-10">
            {/* Content */}
            <div className="space-y-6">
              <Badge className="bg-yellow-400 text-yellow-900 hover:bg-yellow-500" data-testid="badge-promo">
                VOUCHER SEPTEMBER SPESIAL
              </Badge>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight" data-testid="text-hero-title">
                Hunian Strategis, Nyaman, dan Bersubsidi
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-hero-description">
                Wujudkan rumah impianmu di sini. Harga <strong className="text-foreground">185 juta</strong> murni subsidi pemerintah. 
                Booking sekarang <strong className="text-foreground">bonus kulkas 1 pintu</strong> (tanpa diundi) & cicilan flat.
              </p>

              {/* Feature chips */}
              <div className="flex flex-wrap gap-3" data-testid="chips-features">
                {['Tanpa DP', 'Booking 500K', 'Double Dinding', 'Bantu KPR s/d Akad'].map((feature) => (
                  <span 
                    key={feature}
                    className="px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button 
                  onClick={handlePromoClick}
                  size="lg"
                  className="shadow-lg shadow-primary/25"
                  data-testid="button-ambil-promo"
                >
                  Ambil Promo
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={handleCicilanClick}
                  data-testid="button-lihat-cicilan"
                >
                  Lihat Cicilan
                </Button>
              </div>
            </div>

            {/* Image Carousel */}
            <div className="relative">
              <Card className="p-3 bg-gradient-to-b from-background to-accent/20">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  {images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`Property view ${index + 1}`}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                        index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                      }`}
                      data-testid={`img-hero-${index}`}
                    />
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}