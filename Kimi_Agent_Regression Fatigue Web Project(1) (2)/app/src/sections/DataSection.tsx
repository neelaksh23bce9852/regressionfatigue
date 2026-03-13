import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FlaskConical, Calculator, AlertTriangle } from 'lucide-react';

const rawData = [
  { point: 1, cycles: '10,000', crackLength: 11.2 },
  { point: 2, cycles: '30,000', crackLength: 11.9 },
  { point: 3, cycles: '50,000', crackLength: 13.0 },
  { point: 4, cycles: '70,000', crackLength: 14.8 },
  { point: 5, cycles: '90,000', crackLength: 17.5 },
];

const processedData = [
  { interval: '1-2', deltaA: 0.7, deltaN: '20,000', dadN: '3.50×10⁻⁵', deltaK: 13.13 },
  { interval: '2-3', deltaA: 1.1, deltaN: '20,000', dadN: '5.50×10⁻⁵', deltaK: 13.53 },
  { interval: '3-4', deltaA: 1.8, deltaN: '20,000', dadN: '9.00×10⁻⁵', deltaK: 14.15 },
  { interval: '4-5', deltaA: 2.7, deltaN: '20,000', dadN: '1.35×10⁻⁴', deltaK: 15.09 },
];

export default function DataSection() {
  return (
    <div className="py-24 bg-[#1A1D21]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-[#DC2626]" />
            <span className="font-caption text-sm text-[#DC2626] tracking-wider">METHODOLOGY</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-[#E8E9EB] mb-6">
            Experimental Data and Methodology
          </h2>
          <p className="font-body text-lg text-[#A9B4C2] max-w-3xl leading-relaxed">
            The experimental setup following ASTM E647 standards, the Compact Tension specimen 
            configuration, and the data acquisition process for fatigue crack growth analysis.
          </p>
        </div>

        {/* ASTM Standard and Specimen */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                  <FlaskConical className="w-7 h-7 text-[#DC2626]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  ASTM E647 Standard
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                All testing follows <strong className="text-[#E8E9EB]">ASTM E647</strong> - the internationally 
                recognized standard for measurement of fatigue crack growth rates. This ensures:
              </p>
              <ul className="space-y-2 text-base text-[#A9B4C2]">
                <li className="flex items-start gap-2">
                  <i className="fas fa-check text-[#DC2626] mt-1" />
                  <span>Reproducible test procedures</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="fas fa-check text-[#DC2626] mt-1" />
                  <span>Consistent data quality</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="fas fa-check text-[#DC2626] mt-1" />
                  <span>Comparable results across laboratories</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-[#2D3136] border-l-4 border-[#A9B4C2] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#A9B4C2]/20 rounded-lg flex items-center justify-center">
                  <Calculator className="w-7 h-7 text-[#A9B4C2]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Specimen Configuration
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                <strong className="text-[#E8E9EB]">Compact Tension C(T)</strong> specimen of aluminum 
                alloy provides optimal stress intensity factor calibration and stable crack propagation characteristics.
              </p>
              <div className="bg-[#1A1D21] p-4 rounded-lg">
                <div className="font-caption text-sm text-[#6B7885] mb-2">TESTING PARAMETERS</div>
                <div className="grid grid-cols-2 gap-2 text-base text-[#A9B4C2]">
                  <div><span className="text-[#DC2626]">Material:</span> Aluminum alloy</div>
                  <div><span className="text-[#DC2626]">Loading:</span> Constant amplitude</div>
                  <div><span className="text-[#DC2626]">Stress ratio:</span> Controlled</div>
                  <div><span className="text-[#DC2626]">Frequency:</span> 10-30 Hz</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Raw Data Table */}
        <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0 mb-8">
          <CardHeader>
            <CardTitle className="font-heading text-xl text-[#E8E9EB]">
              Raw Experimental Data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-body text-base text-[#A9B4C2] leading-relaxed mb-4">
              The fundamental datasets from fatigue testing include crack length measurements 
              recorded at corresponding load cycles:
            </p>
            <div className="bg-[#1A1D21] rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-b-2 border-[#DC2626]">
                    <TableHead className="text-[#DC2626] font-heading">Point</TableHead>
                    <TableHead className="text-[#DC2626] font-heading text-right">Cycles (N)</TableHead>
                    <TableHead className="text-[#DC2626] font-heading text-right">Crack Length (mm)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rawData.map((row) => (
                    <TableRow key={row.point} className="border-b border-[#6B7885]/30">
                      <TableCell className="text-[#A9B4C2]">{row.point}</TableCell>
                      <TableCell className="text-right text-[#A9B4C2]">{row.cycles}</TableCell>
                      <TableCell className="text-right text-[#A9B4C2]">{row.crackLength}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-4 bg-[#1A1D21] p-4 rounded-lg">
              <div className="font-caption text-sm text-[#6B7885] mb-2">TEST CONDITIONS</div>
              <div className="grid sm:grid-cols-3 gap-4 text-base text-[#A9B4C2]">
                <div className="flex justify-between">
                  <span>Stress range (Δσ):</span>
                  <span className="font-heading text-[#DC2626]">70 MPa</span>
                </div>
                <div className="flex justify-between">
                  <span>Specimen width (W):</span>
                  <span className="font-heading text-[#DC2626]">50 mm</span>
                </div>
                <div className="flex justify-between">
                  <span>Initial crack (a₀):</span>
                  <span className="font-heading text-[#DC2626]">11.2 mm</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Secant Method */}
        <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0 mb-8">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-7 h-7 text-[#DC2626]" />
              </div>
              <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                The Secant Method
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
              The <strong className="text-[#E8E9EB]">Secant Method</strong> (point-to-point or "rise-over-run" 
              technique) calculates crack growth rate by dividing the change in crack length by the change 
              in cycles between adjacent data points:
            </p>
            <div className="bg-[#1A1D21] p-6 rounded-lg">
              <div className="font-heading text-2xl text-[#DC2626] text-center">
                da/dN = (aᵢ₊₁ - aᵢ) / (Nᵢ₊₁ - Nᵢ)
              </div>
            </div>
            <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
              This approach provides <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">direct, point-to-point differentiation</span>{' '}
              of experimental measurements. While mathematically straightforward, it exhibits extreme sensitivity to experimental noise.
            </p>
          </CardContent>
        </Card>

        {/* Processed Data Table */}
        <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
          <CardHeader>
            <CardTitle className="font-heading text-xl text-[#E8E9EB]">
              Processed Data: da/dN and ΔK Values
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-[#1A1D21] rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-b-2 border-[#DC2626]">
                    <TableHead className="text-[#DC2626] font-heading">Interval</TableHead>
                    <TableHead className="text-[#DC2626] font-heading text-right">Δa (mm)</TableHead>
                    <TableHead className="text-[#DC2626] font-heading text-right">ΔN (cycles)</TableHead>
                    <TableHead className="text-[#DC2626] font-heading text-right">da/dN (mm/cycle)</TableHead>
                    <TableHead className="text-[#DC2626] font-heading text-right">ΔK (MPa√m)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {processedData.map((row) => (
                    <TableRow key={row.interval} className="border-b border-[#6B7885]/30">
                      <TableCell className="text-[#A9B4C2]">{row.interval}</TableCell>
                      <TableCell className="text-right text-[#A9B4C2]">{row.deltaA}</TableCell>
                      <TableCell className="text-right text-[#A9B4C2]">{row.deltaN}</TableCell>
                      <TableCell className="text-right text-[#DC2626] font-mono">{row.dadN}</TableCell>
                      <TableCell className="text-right text-[#DC2626] font-mono">{row.deltaK}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-4 bg-[#1A1D21] p-4 rounded-lg">
              <div className="font-caption text-sm text-[#6B7885] mb-2">KEY OBSERVATIONS</div>
              <ul className="space-y-1 text-base text-[#A9B4C2]">
                <li className="flex items-start gap-2">
                  <i className="fas fa-arrow-up text-[#DC2626] mt-1" />
                  <span>Crack growth rate increases with ΔK</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="fas fa-chart-line text-[#DC2626] mt-1" />
                  <span>Non-linear relationship evident</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="fas fa-exclamation-triangle text-[#DC2626] mt-1" />
                  <span>Data scatter from measurement noise</span>
                </li>
              </ul>
            </div>
            <div className="mt-4 bg-[#DC2626]/10 p-4 rounded-lg border border-[#DC2626]/30">
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                <strong className="text-[#E8E9EB]">Important:</strong> Crack length must be converted to{' '}
                <span className="text-[#DC2626] font-bold">meters</span> for ΔK calculations to obtain 
                standard units of MPa√m. All calculations use a = [0.0112, 0.0119, 0.0130, 0.0148] meters.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
