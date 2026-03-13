import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FunctionSquare, Sigma, TrendingUp } from 'lucide-react';

export default function TheorySection() {
  return (
    <div className="py-24 bg-[#1A1D21]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-[#DC2626]" />
            <span className="font-caption text-sm text-[#DC2626] tracking-wider">THEORY</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-[#E8E9EB] mb-6">
            Theoretical Foundations of Fatigue Crack Growth
          </h2>
          <p className="font-body text-lg text-[#A9B4C2] max-w-3xl leading-relaxed">
            The core theoretical framework including the Paris-Erdogan Law, the three distinct regions 
            of crack growth, and the relationship between crack growth rate and stress intensity factor range.
          </p>
        </div>

        {/* Paris-Erdogan Law */}
        <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0 mb-8">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                <FunctionSquare className="w-7 h-7 text-[#DC2626]" />
              </div>
              <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                The Paris-Erdogan Law
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
              The <strong className="text-[#E8E9EB]">Paris-Erdogan Law</strong> is the fundamental 
              constitutive relationship governing stable fatigue crack propagation in{' '}
              <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">Region II</span> of the crack growth curve.
            </p>
            <div className="bg-[#1A1D21] p-6 rounded-lg">
              <div className="font-caption text-sm text-[#6B7885] mb-3">PARIS-ERDOGAN EQUATION</div>
              <div className="font-heading text-3xl text-[#DC2626] text-center mb-4">
                da/dN = C(ΔK)ᵐ
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-base text-[#A9B4C2]">
                <div>
                  <span className="text-[#DC2626] font-bold">da/dN:</span> Crack growth rate
                </div>
                <div>
                  <span className="text-[#DC2626] font-bold">ΔK:</span> Stress intensity range
                </div>
                <div>
                  <span className="text-[#DC2626] font-bold">C:</span> Paris coefficient
                </div>
                <div>
                  <span className="text-[#DC2626] font-bold">m:</span> Paris exponent
                </div>
              </div>
            </div>
            <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
              This <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">power-law relationship</span>{' '}
              captures the essential physics: crack growth rate increases exponentially with stress 
              intensity factor range, with material-specific constants C and m determined experimentally.
            </p>
          </CardContent>
        </Card>

        {/* Stress Intensity Factor and Three Regions */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Stress Intensity Factor */}
          <Card className="bg-[#2D3136] border-l-4 border-[#A9B4C2] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#A9B4C2]/20 rounded-lg flex items-center justify-center">
                  <Sigma className="w-7 h-7 text-[#A9B4C2]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Stress Intensity Factor Range (ΔK)
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                The <strong className="text-[#E8E9EB]">stress intensity factor range</strong> represents 
                the primary driving force for crack propagation under cyclic loading:
              </p>
              <div className="bg-[#1A1D21] p-4 rounded-lg">
                <div className="font-heading text-2xl text-[#DC2626] text-center">
                  ΔK = Kₘₐₓ - Kₘᵢₙ = Δσ√(πa)
                </div>
              </div>
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                For a center-cracked plate under uniform tension, this simplified formula relates 
                stress range (Δσ) and crack length (a) to the intensity of the stress field at the 
                crack tip. Units are <span className="text-[#DC2626]">MPa√m</span>.
              </p>
            </CardContent>
          </Card>

          {/* Three Regions */}
          <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-[#DC2626]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Three Regions of Crack Growth
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed mb-4">
                The complete <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">da/dN vs. ΔK</span>{' '}
                relationship exhibits a characteristic{' '}
                <strong className="text-[#E8E9EB]">sigmoidal S-shaped curve</strong> with three distinct regimes:
              </p>
              <Tabs defaultValue="region1" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-[#1A1D21]">
                  <TabsTrigger value="region1" className="data-[state=active]:bg-[#6B7885]">Region I</TabsTrigger>
                  <TabsTrigger value="region2" className="data-[state=active]:bg-[#DC2626]">Region II</TabsTrigger>
                  <TabsTrigger value="region3" className="data-[state=active]:bg-[#DC2626]">Region III</TabsTrigger>
                </TabsList>
                <TabsContent value="region1" className="mt-4">
                  <div className="bg-[#1A1D21] p-4 rounded-lg border-l-2 border-[#6B7885]">
                    <h4 className="font-heading text-lg font-bold text-[#E8E9EB] mb-2">Threshold Region</h4>
                    <p className="font-body text-base text-[#A9B4C2]">
                      Near-threshold behavior where da/dN approaches zero as ΔK → ΔKₜₕ. 
                      Below the threshold stress intensity (ΔKₜₕ), crack growth is negligible 
                      and cracks remain dormant.
                    </p>
                  </div>
                </TabsContent>
                <TabsContent value="region2" className="mt-4">
                  <div className="bg-[#1A1D21] p-4 rounded-lg border-l-2 border-[#DC2626]">
                    <h4 className="font-heading text-lg font-bold text-[#E8E9EB] mb-2">Paris Region (Stable Growth)</h4>
                    <p className="font-body text-base text-[#A9B4C2]">
                      Linear relationship on log-log plot described by Paris-Erdogan Law. 
                      This is the <span className="text-[#DC2626]">stable crack growth regime</span>{' '}
                      where most engineering analysis occurs.
                    </p>
                  </div>
                </TabsContent>
                <TabsContent value="region3" className="mt-4">
                  <div className="bg-[#1A1D21] p-4 rounded-lg border-l-2 border-[#DC2626]">
                    <h4 className="font-heading text-lg font-bold text-[#E8E9EB] mb-2">Unstable Fracture</h4>
                    <p className="font-body text-base text-[#A9B4C2]">
                      Rapid acceleration as Kₘₐₓ approaches material fracture toughness Kc. 
                      Crack growth becomes unstable and catastrophic failure occurs.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Crack Growth Curve Visualization */}
        <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
          <CardHeader>
            <CardTitle className="font-heading text-xl text-[#E8E9EB]">
              Typical Fatigue Crack Growth Rate Curve
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-[#1A1D21] p-6 rounded-lg">
              <svg viewBox="0 0 800 400" className="w-full h-auto">
                {/* Axes */}
                <line x1="80" y1="350" x2="750" y2="350" stroke="#6B7885" strokeWidth="2" />
                <line x1="80" y1="350" x2="80" y2="50" stroke="#6B7885" strokeWidth="2" />
                
                {/* Axis Labels */}
                <text x="415" y="390" textAnchor="middle" fill="#A9B4C2" fontSize="16" fontFamily="Quattrocento Sans">
                  Stress Intensity Factor Range, ΔK (MPa√m)
                </text>
                <text x="30" y="200" textAnchor="middle" fill="#A9B4C2" fontSize="16" fontFamily="Quattrocento Sans" transform="rotate(-90, 30, 200)">
                  Crack Growth Rate, da/dN (mm/cycle)
                </text>
                
                {/* Sigmoidal Curve */}
                <path
                  d="M 150 320 Q 200 300 250 250 Q 300 180 400 150 Q 500 120 650 80"
                  stroke="#DC2626"
                  strokeWidth="3"
                  fill="none"
                />
                
                {/* Region Labels */}
                <text x="180" y="290" fill="#6B7885" fontSize="14" fontFamily="Chiron Hei HK" fontWeight="bold">Region I</text>
                <text x="350" y="200" fill="#DC2626" fontSize="14" fontFamily="Chiron Hei HK" fontWeight="bold">Region II</text>
                <text x="550" y="110" fill="#DC2626" fontSize="14" fontFamily="Chiron Hei HK" fontWeight="bold">Region III</text>
                
                {/* Threshold and Critical Points */}
                <line x1="200" y1="50" x2="200" y2="350" stroke="#6B7885" strokeWidth="1" strokeDasharray="5,5" />
                <text x="200" y="40" textAnchor="middle" fill="#6B7885" fontSize="12">ΔKₜₕ</text>
                
                <line x1="650" y1="50" x2="650" y2="350" stroke="#DC2626" strokeWidth="1" strokeDasharray="5,5" />
                <text x="650" y="40" textAnchor="middle" fill="#DC2626" fontSize="12">Kc</text>
                
                {/* Log scale indicators */}
                <text x="750" y="365" textAnchor="end" fill="#6B7885" fontSize="12">→ log scale →</text>
                <text x="65" y="60" textAnchor="end" fill="#6B7885" fontSize="12">↑ log</text>
              </svg>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
