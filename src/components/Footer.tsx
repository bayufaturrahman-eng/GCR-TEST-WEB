import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Home } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { label: "Beranda", href: "beranda" },
    { label: "Spesifikasi", href: "spesifikasi" },
    { label: "Site Plan", href: "siteplan" },
    { label: "Simulasi Kredit", href: "kredit" },
    { label: "Lokasi", href: "lokasi" },
    { label: "Promo", href: "promo" },
    { label: "Kontak", href: "kontak" }
  ];

  const propertyInfo = [
    "Rumah Type 36/60",
    "Harga Rp 185 Juta",
    "Subsidi Pemerintah",
    "Tanpa Uang Muka",
    "Cicilan Flat",
    "Double Dinding"
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppClick = () => {
    console.log('Footer WhatsApp link clicked');
    window.open("https://wa.me/6285954578991?text=Halo%20GCR%2C%20saya%20ingin%20informasi%20lengkap%20tentang%20Green%20Cisoka%20Residence.", "_blank");
  };

  return (
    <footer className="bg-card/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500"></div>
              <div>
                <h3 className="font-black text-foreground text-lg">GREEN CISOKA</h3>
                <p className="text-sm text-muted-foreground">RESIDENCE</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Hunian strategis, nyaman, dan bersubsidi di lokasi prime Cisoka, Tangerang. 
              Wujudkan rumah impian keluarga Anda bersama kami.
            </p>
            <Button 
              onClick={handleWhatsAppClick}
              className="w-full"
              data-testid="button-footer-whatsapp"
            >
              <Phone className="h-4 w-4 mr-2" />
              Hubungi Sekarang
            </Button>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Menu Cepat</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
                    data-testid={`footer-link-${link.href}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Info Properti</h4>
            <ul className="space-y-2">
              {propertyInfo.map((info, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                  <span className="text-sm text-muted-foreground">{info}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Kontak</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground">
                    Jl. Raya Cisoka, Cisoka<br />
                    Tangerang, Banten 15730
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <a 
                  href="tel:+6285954578991" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-phone"
                >
                  +62 859-5457-8991
                </a>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <a 
                  href="mailto:info@greencisoka.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-email"
                >
                  info@greencisoka.com
                </a>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground">
                    Senin - Minggu<br />
                    08:00 - 17:00 WIB
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground">
              © 2024 Green Cisoka Residence. All rights reserved.
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Developed with</span>
              <Home className="h-4 w-4 text-primary" />
              <span>for better living</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}