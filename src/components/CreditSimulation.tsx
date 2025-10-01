import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, TrendingUp, Clock, DollarSign } from "lucide-react";

export default function CreditSimulation() {
  const [income, setIncome] = useState<string>("5000000");
  const [tenor, setTenor] = useState<string>("15");
  const [calculationResult, setCalculationResult] = useState<any>(null);

  const calculateCredit = () => {
    console.log('Calculating credit simulation');
    const monthlyIncome = parseInt(income);
    const tenorYears = parseInt(tenor);
    
    // Mock calculation - todo: remove mock functionality
    const housePrice = 185000000;
    const downPayment = 0; // Tanpa DP
    const loanAmount = housePrice - downPayment;
    const interestRate = 0.05; // 5% annual
    const monthlyRate = interestRate / 12;
    const numberOfPayments = tenorYears * 12;
    
    const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                          (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = totalPayment - loanAmount;
    
    // Check affordability (30% rule)
    const maxAffordable = monthlyIncome * 0.3;
    const isAffordable = monthlyPayment <= maxAffordable;
    
    setCalculationResult({
      monthlyPayment: Math.round(monthlyPayment),
      totalPayment: Math.round(totalPayment),
      totalInterest: Math.round(totalInterest),
      isAffordable,
      maxAffordable: Math.round(maxAffordable)
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleConsultClick = () => {
    console.log('Konsultasi WhatsApp link clicked');
    window.open("https://wa.me/6285954578991?text=Halo%20GCR%2C%20saya%20ingin%20konsultasi%20mengenai%20KPR%20dan%20simulasi%20kredit.", "_blank");
  };

  return (
    <section id="kredit" className="py-12 bg-accent/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-credit-title">
            Simulasi Kredit
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-credit-description">
            Hitung cicilan bulanan yang sesuai dengan kemampuan keuangan Anda.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Calculator */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-primary" />
                Kalkulator KPR
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="income">Penghasilan Bulanan</Label>
                <Input
                  id="income"
                  type="number"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  placeholder="5000000"
                  data-testid="input-income"
                />
                <p className="text-sm text-muted-foreground">
                  Masukkan total penghasilan bulanan kotor
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tenor">Tenor Kredit</Label>
                <Select value={tenor} onValueChange={setTenor}>
                  <SelectTrigger data-testid="select-tenor">
                    <SelectValue placeholder="Pilih tenor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10 Tahun</SelectItem>
                    <SelectItem value="15">15 Tahun</SelectItem>
                    <SelectItem value="20">20 Tahun</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-accent/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Detail Properti</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Harga Rumah:</span>
                    <span className="font-medium">Rp 185.000.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Uang Muka:</span>
                    <span className="font-medium">Rp 0 (Tanpa DP)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Jumlah Pinjaman:</span>
                    <span className="font-medium">Rp 185.000.000</span>
                  </div>
                </div>
              </div>

              <Button 
                onClick={calculateCredit} 
                className="w-full"
                data-testid="button-calculate"
              >
                Hitung Simulasi
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Hasil Simulasi
              </CardTitle>
            </CardHeader>
            <CardContent>
              {calculationResult ? (
                <div className="space-y-6">
                  {/* Affordability Status */}
                  <div className={`p-4 rounded-lg ${calculationResult.isAffordable ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                    <div className={`font-semibold ${calculationResult.isAffordable ? 'text-green-800' : 'text-red-800'}`}>
                      {calculationResult.isAffordable ? '✅ Mampu Membayar' : '❌ Perlu Evaluasi'}
                    </div>
                    <p className={`text-sm mt-1 ${calculationResult.isAffordable ? 'text-green-600' : 'text-red-600'}`}>
                      {calculationResult.isAffordable 
                        ? 'Cicilan sesuai dengan kemampuan finansial Anda'
                        : 'Cicilan melebihi 30% dari penghasilan bulanan'
                      }
                    </p>
                  </div>

                  {/* Payment Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-accent/50 rounded-lg" data-testid="result-monthly-payment">
                      <DollarSign className="h-6 w-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">
                        {formatCurrency(calculationResult.monthlyPayment)}
                      </div>
                      <div className="text-sm text-muted-foreground">Cicilan Bulanan</div>
                    </div>

                    <div className="text-center p-4 bg-accent/50 rounded-lg" data-testid="result-max-affordable">
                      <Clock className="h-6 w-6 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold text-foreground">
                        {formatCurrency(calculationResult.maxAffordable)}
                      </div>
                      <div className="text-sm text-muted-foreground">Batas Kemampuan</div>
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Pembayaran:</span>
                      <span className="font-medium">{formatCurrency(calculationResult.totalPayment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Bunga:</span>
                      <span className="font-medium">{formatCurrency(calculationResult.totalInterest)}</span>
                    </div>
                  </div>

                  <Button 
                    onClick={handleConsultClick}
                    variant="outline" 
                    className="w-full"
                    data-testid="button-konsultasi"
                  >
                    Konsultasi dengan Marketing
                  </Button>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Calculator className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Masukkan data Anda dan klik "Hitung Simulasi" untuk melihat hasil perhitungan.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}