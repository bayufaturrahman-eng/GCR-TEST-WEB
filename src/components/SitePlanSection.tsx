import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Home, TreePine, Car } from "lucide-react";
import sitePlanImage from "@assets/generated_images/Site_plan_blueprint_layout_97587340.png";

export default function SitePlanSection() {
  const [selectedPlot, setSelectedPlot] = useState<string | null>(null);

  // Mock plot data - todo: remove mock functionality
  const plotData = {
    "A1": { unit: "A1", type: "Type 36", status: "Available", price: "185 juta" },
    "A2": { unit: "A2", type: "Type 36", status: "Sold", price: "185 juta" },
    "B1": { unit: "B1", type: "Type 36", status: "Available", price: "185 juta" },
    "B2": { unit: "B2", type: "Type 36", status: "Reserved", price: "185 juta" },
  };

  const handlePlotClick = (plotId: string) => {
    console.log(`Plot ${plotId} clicked`);
    setSelectedPlot(plotId);
  };

  const sitePlanInfo = [
    {
      icon: Home,
      title: "Total Unit",
      value: "120 Unit",
      description: "Rumah subsidi berkualitas"
    },
    {
      icon: TreePine,
      title: "Lahan Hijau",
      value: "25%",
      description: "Area taman dan rekreasi"
    },
    {
      icon: Car,
      title: "Fasilitas",
      value: "Lengkap",
      description: "Masjid, taman bermain, security"
    },
    {
      icon: MapPin,
      title: "Lokasi",
      value: "Strategis",
      description: "Akses mudah ke mana-mana"
    }
  ];

  return (
    <section id="siteplan" className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-siteplan-title">
            Site Plan & Layout
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-siteplan-description">
            Tata letak yang terencana dengan baik untuk menciptakan lingkungan yang nyaman dan harmonis.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Site Plan Image */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="master-plan" className="w-full" data-testid="tabs-siteplan">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="master-plan" data-testid="tab-master-plan">Master Plan</TabsTrigger>
                <TabsTrigger value="unit-plan" data-testid="tab-unit-plan">Denah Unit</TabsTrigger>
              </TabsList>
              
              <TabsContent value="master-plan" className="mt-6">
                <Card className="overflow-hidden">
                  <div className="relative">
                    <img 
                      src={sitePlanImage} 
                      alt="Site Plan Green Cisoka Residence"
                      className="w-full h-auto"
                      data-testid="img-site-plan"
                    />
                    
                    {/* Interactive plot overlays - mock functionality */}
                    <div className="absolute inset-0">
                      {Object.keys(plotData).map((plotId, index) => {
                        const plot = plotData[plotId as keyof typeof plotData];
                        const positions = [
                          { top: '30%', left: '25%' },
                          { top: '30%', left: '45%' },
                          { top: '50%', left: '25%' },
                          { top: '50%', left: '45%' }
                        ];
                        
                        return (
                          <div
                            key={plotId}
                            className={`absolute w-12 h-8 border-2 rounded cursor-pointer transition-all ${
                              plot.status === 'Available' 
                                ? 'border-primary bg-primary/20 hover:bg-primary/30' 
                                : plot.status === 'Reserved'
                                ? 'border-yellow-500 bg-yellow-500/20'
                                : 'border-red-500 bg-red-500/20'
                            }`}
                            style={positions[index]}
                            onClick={() => handlePlotClick(plotId)}
                            data-testid={`plot-${plotId}`}
                          >
                            <span className="text-xs font-semibold text-center block leading-8">
                              {plotId}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  
                  {/* Legend */}
                  <CardContent className="border-t bg-accent/20 p-4">
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-primary bg-primary/20 rounded"></div>
                        <span>Available</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-yellow-500 bg-yellow-500/20 rounded"></div>
                        <span>Reserved</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-red-500 bg-red-500/20 rounded"></div>
                        <span>Sold</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="unit-plan" className="mt-6">
                <Card>
                  <CardContent className="p-8 text-center">
                    <Home className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Denah Unit Type 36</h3>
                    <p className="text-muted-foreground mb-4">
                      Denah lengkap akan tersedia setelah booking konfirmasi
                    </p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="text-left">
                        <div className="font-medium">Luas Tanah: 60 m²</div>
                        <div className="font-medium">Luas Bangunan: 36 m²</div>
                      </div>
                      <div className="text-left">
                        <div className="font-medium">2 Kamar Tidur</div>
                        <div className="font-medium">1 Kamar Mandi</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Site Info */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Informasi Site Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {sitePlanInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div key={index} className="flex items-start gap-3" data-testid={`info-${index}`}>
                      <IconComponent className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="font-medium text-foreground">{info.title}</div>
                        <div className="text-lg font-bold text-primary">{info.value}</div>
                        <div className="text-sm text-muted-foreground">{info.description}</div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Selected Plot Info */}
            {selectedPlot && (
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Home className="h-5 w-5" />
                    Unit {selectedPlot}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type:</span>
                      <span className="font-medium">{plotData[selectedPlot as keyof typeof plotData].type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge 
                        variant={plotData[selectedPlot as keyof typeof plotData].status === 'Available' ? 'default' : 'secondary'}
                      >
                        {plotData[selectedPlot as keyof typeof plotData].status}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Harga:</span>
                      <span className="font-bold text-primary">{plotData[selectedPlot as keyof typeof plotData].price}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}