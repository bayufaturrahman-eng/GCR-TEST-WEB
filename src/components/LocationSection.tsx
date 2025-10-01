import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Clock, Car, Train, Building2, Hospital, GraduationCap, ShoppingBag } from "lucide-react";

export default function LocationSection() {
  const nearbyFacilities = [
    {
      icon: Train,
      name: "Stasiun Cisoka",
      distance: "10 menit",
      type: "Transportasi",
      color: "text-blue-600"
    },
    {
      icon: GraduationCap,
      name: "SD/SMP Terdekat",
      distance: "5 menit",
      type: "Pendidikan",
      color: "text-green-600"
    },
    {
      icon: ShoppingBag,
      name: "Pasar Cisoka",
      distance: "8 menit",
      type: "Belanja",
      color: "text-purple-600"
    },
    {
      icon: Hospital,
      name: "Rumah Sakit",
      distance: "15 menit",
      type: "Kesehatan",
      color: "text-red-600"
    },
    {
      icon: Building2,
      name: "Kantor Kecamatan",
      distance: "12 menit",
      type: "Pemerintahan",
      color: "text-orange-600"
    },
    {
      icon: Car,
      name: "Terminal Bus",
      distance: "18 menit",
      type: "Transportasi",
      color: "text-blue-600"
    }
  ];

  const locationAdvantages = [
    "Akses mudah ke Jakarta via Kereta Api",
    "Dekat dengan pusat pendidikan berkualitas",
    "Lingkungan aman dan nyaman untuk keluarga",
    "Fasilitas umum lengkap di sekitar lokasi",
    "Harga properti masih terjangkau",
    "Potensi investasi yang baik untuk masa depan"
  ];

  const handleDirectionsClick = () => {
    console.log('Google Maps directions clicked');
    window.open("https://maps.google.com/", "_blank");
  };

  const handleVisitClick = () => {
    console.log('Visit location WhatsApp link clicked');
    window.open("https://wa.me/6285954578991?text=Halo%20GCR%2C%20saya%20ingin%20survey%20lokasi%20dan%20jadwal%20kunjungan.", "_blank");
  };

  return (
    <section id="lokasi" className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-location-title">
            Lokasi Strategis
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-location-description">
            Berlokasi di Cisoka, Tangerang dengan akses mudah ke berbagai fasilitas penting.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Green Cisoka Residence
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Map Placeholder */}
                <div className="bg-accent/30 rounded-lg h-80 flex items-center justify-center relative overflow-hidden">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Lokasi Strategis</h3>
                    <p className="text-muted-foreground mb-4">Cisoka, Tangerang, Banten</p>
                    <Badge variant="secondary" className="mb-4">
                      Koordinat: -6.1234, 106.1234
                    </Badge>
                  </div>
                  
                  {/* Simulated map roads */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/2 left-0 right-0 h-2 bg-muted-foreground transform -translate-y-1/2"></div>
                    <div className="absolute top-0 bottom-0 left-1/2 w-2 bg-muted-foreground transform -translate-x-1/2"></div>
                  </div>
                  
                  {/* Location marker */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-6 h-6 bg-primary rounded-full border-4 border-background shadow-lg"></div>
                  </div>
                </div>
                
                <div className="flex gap-3 mt-4">
                  <Button 
                    onClick={handleDirectionsClick}
                    variant="outline" 
                    className="flex-1"
                    data-testid="button-directions"
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Lihat di Maps
                  </Button>
                  <Button 
                    onClick={handleVisitClick}
                    className="flex-1"
                    data-testid="button-visit"
                  >
                    <Clock className="h-4 w-4 mr-2" />
                    Jadwalkan Kunjungan
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Location Info */}
          <div className="space-y-6">
            {/* Nearby Facilities */}
            <Card>
              <CardHeader>
                <CardTitle>Fasilitas Terdekat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {nearbyFacilities.map((facility, index) => {
                  const IconComponent = facility.icon;
                  return (
                    <div key={index} className="flex items-center justify-between" data-testid={`facility-${index}`}>
                      <div className="flex items-center gap-3">
                        <IconComponent className={`h-5 w-5 ${facility.color}`} />
                        <div>
                          <div className="font-medium text-foreground">{facility.name}</div>
                          <div className="text-sm text-muted-foreground">{facility.type}</div>
                        </div>
                      </div>
                      <Badge variant="outline" className="font-medium">
                        {facility.distance}
                      </Badge>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Location Advantages */}
            <Card>
              <CardHeader>
                <CardTitle>Keunggulan Lokasi</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {locationAdvantages.map((advantage, index) => (
                    <li key={index} className="flex items-start gap-3" data-testid={`advantage-${index}`}>
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground">{advantage}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Address Info */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-primary">Alamat Lengkap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div><strong>Green Cisoka Residence</strong></div>
                  <div>Jl. Raya Cisoka, Desa Cisoka</div>
                  <div>Kecamatan Cisoka, Kabupaten Tangerang</div>
                  <div>Banten 15730, Indonesia</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}