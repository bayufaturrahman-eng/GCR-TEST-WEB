import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { href: "beranda", label: "Beranda" },
    { href: "spesifikasi", label: "Spesifikasi" },
    { href: "siteplan", label: "Site Plan" },
    { href: "kredit", label: "Simulasi" },
    { href: "lokasi", label: "Lokasi" },
    { href: "promo", label: "Promo" },
    { href: "kontak", label: "Kontak" },
  ];

  const handleBookingClick = () => {
    console.log('Booking WhatsApp link clicked');
    window.open("https://wa.me/6285954578991?text=Halo%20GCR%2C%20saya%20ingin%20booking%20unit.", "_blank");
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          {/* Brand */}
          <div className="flex items-center gap-3" data-testid="brand-logo">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500"></div>
            <span className="font-black text-foreground text-lg">GREEN CISOKA RESIDENCE</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex">
            <ul className="flex gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors relative hover-elevate"
                    data-testid={`nav-${item.href}`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop CTA Button */}
          <Button 
            onClick={handleBookingClick}
            className="hidden lg:flex"
            data-testid="button-booking-desktop"
          >
            Booking Sekarang
          </Button>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden"
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-border mt-3 pt-4">
            <nav>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className="block w-full text-left px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                      data-testid={`nav-mobile-${item.href}`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <Button 
              onClick={handleBookingClick}
              className="w-full mt-4"
              data-testid="button-booking-mobile"
            >
              Booking Sekarang
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}