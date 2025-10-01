import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, DollarSign, Gift } from "lucide-react";

export default function PriceSection() {
  const handlePromoClick = () => {
    console.log('Klaim promo WhatsApp link clicked');
    window.open("https://wa.me/6285954578991?text=Halo%20GCR%2C%20saya%20ingin%20ambil%20promo%20kulkas%20September.", "_blank");
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Harga */}
          <Card className="hover-elevate" data-testid="card-harga">
            <CardHeader className="flex flex-row items-center space-y-0 pb-3">
              <DollarSign className="h-6 w-6 text-primary mr-3" />
              <CardTitle className="text-xl">Harga</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black text-orange-500 mb-3" data-testid="text-price">
                Rp 185.000.000
              </div>
              <Badge variant="secondary" data-testid="badge-subsidi">
                Murni subsidi pemerintah
              </Badge>
            </CardContent>
          </Card>

          {/* Keunggulan */}
          <Card className="hover-elevate" data-testid="card-keunggulan">
            <CardHeader className="flex flex-row items-center space-y-0 pb-3">
              <Home className="h-6 w-6 text-primary mr-3" />
              <CardTitle className="text-xl">Keunggulan</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Tanpa DP
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Booking fee hanya Rp 500.000
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Cicilan flat
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Promo */}
          <Card className="hover-elevate border-primary/20" data-testid="card-promo">
            <CardHeader className="flex flex-row items-center space-y-0 pb-3">
              <Gift className="h-6 w-6 text-primary mr-3" />
              <CardTitle className="text-xl">Promo Bulan Ini</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                <strong className="text-foreground">Bonus Kulkas Satu Pintu</strong> tanpa undian untuk setiap booking.
              </p>
              <Button 
                onClick={handlePromoClick}
                className="w-full"
                data-testid="button-klaim-promo"
              >
                Klaim Promo
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}