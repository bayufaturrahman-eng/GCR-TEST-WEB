import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Gift, Calendar, Users, Sparkles } from "lucide-react";

export default function PromoSection() {
  const currentPromos = [
    {
      title: "Bonus Kulkas 1 Pintu",
      description: "Setiap booking unit mendapat bonus kulkas tanpa undian",
      validUntil: "30 September 2024",
      terms: "Berlaku untuk booking bulan September",
      type: "Utama",
      featured: true
    },
    {
      title: "Free Biaya Admin",
      description: "Tidak ada biaya administrasi untuk proses KPR",
      validUntil: "31 Desember 2024",
      terms: "Untuk 50 unit pertama",
      type: "Terbatas",
      featured: false
    },
    {
      title: "Cicilan Flat 15 Tahun",
      description: "Cicilan tetap selama masa kredit tanpa naik",
      validUntil: "Selama stok tersedia",
      terms: "Berlaku untuk semua unit",
      type: "Permanen",
      featured: false
    }
  ];

  const specialOffers = [
    {
      icon: Gift,
      title: "Booking Fee Rendah",
      description: "Hanya Rp 500.000 untuk booking unit",
      highlight: "Rp 500K"
    },
    {
      icon: Calendar,
      title: "Proses Cepat",
      description: "Proses KPR dibantu hingga akad kredit",
      highlight: "Full Support"
    },
    {
      icon: Users,
      title: "Marketing Berpengalaman",
      description: "Tim berpengalaman siap membantu Anda",
      highlight: "Expert Team"
    },
    {
      icon: Sparkles,
      title: "Unit Terbatas",
      description: "Hanya tersedia 120 unit di lokasi prime",
      highlight: "Limited"
    }
  ];

  const handleClaimPromo = (promoTitle: string) => {
    console.log(`Claiming promo: ${promoTitle}`);
    const message = `Halo GCR, saya tertarik dengan promo "${promoTitle}" dan ingin informasi lebih lanjut.`;
    window.open(`https://wa.me/6285954578991?text=${encodeURIComponent(message)}`, "_blank");
  };

  const handleContactSales = () => {
    console.log('Contact sales WhatsApp link clicked');
    window.open("https://wa.me/6285954578991?text=Halo%20GCR%2C%20saya%20ingin%20informasi%20lengkap%20tentang%20semua%20promo%20yang%20tersedia.", "_blank");
  };

  return (
    <section id="promo" className="py-12 bg-accent/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-promo-title">
            Promo & Penawaran Spesial
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-promo-description">
            Dapatkan kesempatan emas dengan berbagai promo menarik yang tersedia terbatas.
          </p>
        </div>

        {/* Main Promos */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {currentPromos.map((promo, index) => (
            <Card 
              key={index} 
              className={`hover-elevate transition-all duration-300 ${promo.featured ? 'border-primary ring-2 ring-primary/20 relative' : ''}`}
              data-testid={`card-promo-${index}`}
            >
              {promo.featured && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    PROMO UTAMA
                  </Badge>
                </div>
              )}
              
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{promo.title}</CardTitle>
                  <Badge variant={promo.featured ? "default" : "secondary"} className="text-xs">
                    {promo.type}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{promo.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Berlaku sampai: {promo.validUntil}</span>
                  </div>
                  <div className="text-xs text-muted-foreground bg-accent/50 p-2 rounded">
                    *{promo.terms}
                  </div>
                </div>
                
                <Button 
                  onClick={() => handleClaimPromo(promo.title)}
                  className="w-full"
                  variant={promo.featured ? "default" : "outline"}
                  data-testid={`button-claim-${index}`}
                >
                  Ambil Promo
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Special Offers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {specialOffers.map((offer, index) => {
            const IconComponent = offer.icon;
            return (
              <Card key={index} className="text-center hover-elevate" data-testid={`offer-${index}`}>
                <CardContent className="pt-6 pb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{offer.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{offer.description}</p>
                  <Badge variant="outline" className="font-semibold">
                    {offer.highlight}
                  </Badge>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <Card className="text-center bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
          <CardContent className="py-8">
            <Gift className="h-16 w-16 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Jangan Lewatkan Kesempatan Emas Ini!
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Promo terbatas dan unit terbatas. Hubungi marketing kami sekarang untuk mendapatkan 
              informasi lengkap dan booking unit impian Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleContactSales}
                size="lg"
                className="shadow-lg shadow-primary/25"
                data-testid="button-contact-sales"
              >
                <Users className="h-5 w-5 mr-2" />
                Hubungi Marketing
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => {
                  const element = document.getElementById('kontak');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                data-testid="button-view-contact"
              >
                Lihat Kontak
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}