import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Phone, MessageCircle, MapPin, Clock, Mail, Send, User } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });

  const contactInfo = [
    {
      icon: Phone,
      title: "Telepon",
      value: "+62 859-5457-8991",
      description: "Hubungi langsung marketing kami",
      action: () => window.open("tel:+6285954578991")
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+62 859-5457-8991",
      description: "Chat via WhatsApp 24/7",
      action: () => window.open("https://wa.me/6285954578991")
    },
    {
      icon: Mail,
      title: "Email",
      value: "info@greencisoka.com",
      description: "Kirim email untuk informasi detail",
      action: () => window.open("mailto:info@greencisoka.com")
    },
    {
      icon: MapPin,
      title: "Alamat",
      value: "Jl. Raya Cisoka, Tangerang",
      description: "Kunjungi sales office kami",
      action: () => console.log('Visit office clicked')
    }
  ];

  const officeHours = [
    { day: "Senin - Jumat", hours: "08:00 - 17:00" },
    { day: "Sabtu - Minggu", hours: "08:00 - 16:00" },
    { day: "Hari Libur", hours: "09:00 - 15:00" }
  ];

  const socialMedia = [
    { name: "WhatsApp", url: "https://wa.me/6285954578991", active: true },
    { name: "Instagram", url: "#", active: false },
    { name: "Facebook", url: "#", active: false },
    { name: "YouTube", url: "#", active: false }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    // Create WhatsApp message
    const message = `Halo GCR, saya ${formData.name}
Telepon: ${formData.phone}
Email: ${formData.email}

Pesan: ${formData.message}

Mohon informasi lebih lanjut tentang Green Cisoka Residence.`;
    
    window.open(`https://wa.me/6285954578991?text=${encodeURIComponent(message)}`, "_blank");
    
    // Reset form
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  const handleQuickContact = (type: string) => {
    console.log(`Quick contact ${type} clicked`);
    const messages = {
      booking: "Halo GCR, saya ingin booking unit dan informasi promo terbaru.",
      survey: "Halo GCR, saya ingin jadwal survey lokasi dan melihat unit.",
      kpr: "Halo GCR, saya butuh bantuan proses KPR dan simulasi kredit.",
      info: "Halo GCR, saya ingin informasi lengkap tentang Green Cisoka Residence."
    };
    
    const message = messages[type as keyof typeof messages] || messages.info;
    window.open(`https://wa.me/6285954578991?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="kontak" className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-contact-title">
            Hubungi Kami
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-description">
            Siap membantu Anda mewujudkan rumah impian. Tim marketing berpengalaman siap melayani.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="h-5 w-5 text-primary" />
                  Kirim Pesan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nama Lengkap *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Masukkan nama lengkap"
                        required
                        data-testid="input-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Nomor Telepon *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="08xx-xxxx-xxxx"
                        required
                        data-testid="input-phone"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="nama@email.com"
                      data-testid="input-email"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Pesan *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tuliskan pertanyaan atau pesan Anda..."
                      rows={4}
                      required
                      data-testid="textarea-message"
                    />
                  </div>
                  
                  <Button type="submit" className="w-full" data-testid="button-send-message">
                    <Send className="h-4 w-4 mr-2" />
                    Kirim via WhatsApp
                  </Button>
                </form>

                {/* Quick Contact Buttons */}
                <div className="mt-6 pt-6 border-t border-border">
                  <h4 className="font-semibold mb-4">Atau hubungi langsung untuk:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleQuickContact('booking')}
                      data-testid="button-quick-booking"
                    >
                      Booking Unit
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleQuickContact('survey')}
                      data-testid="button-quick-survey"
                    >
                      Survey Lokasi
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleQuickContact('kpr')}
                      data-testid="button-quick-kpr"
                    >
                      Bantuan KPR
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleQuickContact('info')}
                      data-testid="button-quick-info"
                    >
                      Info Lengkap
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Methods */}
            <Card>
              <CardHeader>
                <CardTitle>Informasi Kontak</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((contact, index) => {
                  const IconComponent = contact.icon;
                  return (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent/50 cursor-pointer transition-colors"
                      onClick={contact.action}
                      data-testid={`contact-${index}`}
                    >
                      <IconComponent className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="font-medium text-foreground">{contact.title}</div>
                        <div className="text-primary font-semibold">{contact.value}</div>
                        <div className="text-sm text-muted-foreground">{contact.description}</div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Office Hours */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Jam Operasional
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {officeHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center" data-testid={`schedule-${index}`}>
                    <span className="text-muted-foreground">{schedule.day}</span>
                    <Badge variant="outline" className="font-medium">
                      {schedule.hours}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card>
              <CardHeader>
                <CardTitle>Media Sosial</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {socialMedia.map((social, index) => (
                    <div key={index} className="flex items-center justify-between" data-testid={`social-${index}`}>
                      <span className="text-muted-foreground">{social.name}</span>
                      {social.active ? (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => window.open(social.url, "_blank")}
                        >
                          <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                          Aktif
                        </Button>
                      ) : (
                        <Badge variant="secondary">Segera</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="pt-6">
                <div className="text-center">
                  <User className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Marketing Executive</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Hubungi marketing kami untuk konsultasi langsung
                  </p>
                  <Button 
                    onClick={() => window.open("https://wa.me/6285954578991", "_blank")}
                    className="w-full"
                    data-testid="button-marketing-contact"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chat Marketing
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}