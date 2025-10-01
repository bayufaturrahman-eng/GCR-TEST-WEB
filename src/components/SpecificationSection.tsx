import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Building, Home, Wrench, MapPin } from "lucide-react";

export default function SpecificationSection() {
  const specifications = [
    {
      id: "bangunan",
      title: "Spesifikasi Bangunan",
      icon: Building,
      items: [
        { label: "Luas Tanah", value: "60 m²" },
        { label: "Luas Bangunan", value: "36 m²" },
        { label: "Kamar Tidur", value: "2 Kamar" },
        { label: "Kamar Mandi", value: "1 Kamar" },
        { label: "Struktur", value: "Double Dinding" },
        { label: "Atap", value: "Genteng Beton" }
      ]
    },
    {
      id: "material",
      title: "Material & Finishing",
      icon: Wrench,
      items: [
        { label: "Dinding", value: "Batako Double Wall" },
        { label: "Lantai", value: "Keramik 40x40" },
        { label: "Kusen", value: "Aluminium" },
        { label: "Pintu", value: "Panel Door" },
        { label: "Cat", value: "Cat Tembok Berkualitas" },
        { label: "Plafon", value: "GRC Board" }
      ]
    },
    {
      id: "fasilitas",
      title: "Fasilitas Rumah",
      icon: Home,
      items: [
        { label: "Dapur", value: "Kitchen Set Sederhana" },
        { label: "Listrik", value: "1300 Watt" },
        { label: "Air", value: "Sumur Bor + Toren" },
        { label: "Taman", value: "Halaman Depan" },
        { label: "Carport", value: "1 Mobil" },
        { label: "Pagar", value: "Pagar Keliling" }
      ]
    },
    {
      id: "lokasi",
      title: "Keunggulan Lokasi",
      icon: MapPin,
      items: [
        { label: "Jarak ke Stasiun", value: "10 menit" },
        { label: "Jarak ke Sekolah", value: "5 menit" },
        { label: "Jarak ke Pasar", value: "8 menit" },
        { label: "Jarak ke Rumah Sakit", value: "15 menit" },
        { label: "Transportasi", value: "Mudah & Strategis" },
        { label: "Lingkungan", value: "Aman & Nyaman" }
      ]
    }
  ];

  return (
    <section id="spesifikasi" className="py-12 bg-accent/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-spec-title">
            Spesifikasi Lengkap
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-spec-description">
            Rumah berkualitas dengan material pilihan dan fasilitas lengkap untuk kenyamanan keluarga Anda.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4" data-testid="accordion-specifications">
            {specifications.map((spec) => {
              const IconComponent = spec.icon;
              return (
                <AccordionItem key={spec.id} value={spec.id} className="border-0">
                  <Card className="hover-elevate">
                    <AccordionTrigger className="hover:no-underline p-0" data-testid={`trigger-spec-${spec.id}`}>
                      <CardHeader className="flex flex-row items-center space-y-0 w-full">
                        <IconComponent className="h-6 w-6 text-primary mr-4" />
                        <CardTitle className="text-left">{spec.title}</CardTitle>
                      </CardHeader>
                    </AccordionTrigger>
                    <AccordionContent className="pb-0">
                      <CardContent className="pt-0">
                        <div className="grid md:grid-cols-2 gap-4">
                          {spec.items.map((item, index) => (
                            <div 
                              key={index}
                              className="p-3 bg-accent/50 rounded-lg border border-border/50"
                              data-testid={`spec-item-${spec.id}-${index}`}
                            >
                              <div className="text-sm text-muted-foreground font-medium">
                                {item.label}
                              </div>
                              <div className="text-foreground font-semibold mt-1">
                                {item.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </AccordionContent>
                  </Card>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
}