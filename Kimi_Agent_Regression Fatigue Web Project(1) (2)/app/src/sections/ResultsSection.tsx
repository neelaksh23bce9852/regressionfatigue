import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sigma, FunctionSquare, TrendingUp, CheckCircle } from 'lucide-react';

export default function ResultsSection() {
  return (
    <div className="py-24 bg-[#1A1D21]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-[#DC2626]" />
            <span className="font-caption text-sm text-[#DC2626] tracking-wider">REGRESSION ANALYSIS</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-[#E8E9EB] mb-6">
            Linear Regression and Paris Law Constants
          </h2>
          <p className="font-body text-lg text-[#A9B4C2] max-w-3xl leading-relaxed">
            The linear regression methodology applied to log-transformed data, showing the mathematical 
            derivation of Paris Law constants C and m.
          </p>
        </div>

        {/* Log-Log Transformation */}
        <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0 mb-8">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                <FunctionSquare className="w-7 h-7 text-[#DC2626]" />
              </div>
              <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                Log-Log Transformation
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
              To apply linear regression, we transform the Paris-Erdogan equation into{' '}
              <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">linear form</span> by taking logarithms:
            </p>
            <div className="bg-[#1A1D21] p-6 rounded-lg">
              <div className="font-heading text-xl text-[#DC2626] text-center mb-2">
                Original: da/dN = C(ΔK)ᵐ
              </div>
              <div className="text-center text-[#6B7885] mb-2">↓ Take log₁₀ of both sides</div>
              <div className="font-heading text-xl text-[#DC2626] text-center">
                log(da/dN) = m·log(ΔK) + log(C)
              </div>
            </div>
            <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
              This is now in <strong className="text-[#E8E9EB]">y = mx + b</strong> form, where 
              y = log(da/dN), x = log(ΔK), slope = m, and intercept = log(C).
            </p>
          </CardContent>
        </Card>

        {/* Least-Squares Regression */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <Card className="bg-[#2D3136] border-l-4 border-[#A9B4C2] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#A9B4C2]/20 rounded-lg flex items-center justify-center">
                  <Sigma className="w-7 h-7 text-[#A9B4C2]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Least-Squares Regression
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                For n = 4 data points, we calculate slope (m) and intercept (log C) using standard formulae:
              </p>
              <div className="space-y-3">
                <div className="bg-[#1A1D21] p-4 rounded-lg">
                  <div className="font-caption text-sm text-[#DC2626] mb-2">SLOPE (m)</div>
                  <div className="font-heading text-base text-[#E8E9EB] mb-2">
                    m = [nΣ(xy) - ΣxΣy] / [nΣ(x²) - (Σx)²]
                  </div>
                  <div className="font-body text-sm text-[#A9B4C2]">
                    m = [4(-18.914) - (4.579)(-16.632)] / [4(5.251) - (4.579)²]
                  </div>
                  <div className="font-body text-sm text-[#A9B4C2]">
                    m = 0.475 / 0.054 = <span className="text-[#DC2626] font-bold text-lg">8.78</span>
                  </div>
                </div>
                <div className="bg-[#1A1D21] p-4 rounded-lg">
                  <div className="font-caption text-sm text-[#DC2626] mb-2">INTERCEPT (log C)</div>
                  <div className="font-heading text-base text-[#E8E9EB] mb-2">
                    log C = [Σy - mΣx] / n
                  </div>
                  <div className="font-body text-sm text-[#A9B4C2]">
                    log C = [-16.632 - 8.78(4.579)] / 4
                  </div>
                  <div className="font-body text-sm text-[#A9B4C2]">
                    log C = <span className="text-[#DC2626] font-bold text-lg">-14.211</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-[#DC2626]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Final Paris Law Constants
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="bg-[#1A1D21] p-4 rounded-lg border-l-4 border-[#DC2626]">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-heading text-lg font-bold text-[#E8E9EB]">Paris Exponent (m)</h4>
                    <div className="font-heading text-4xl font-bold text-[#DC2626]">8.78</div>
                  </div>
                  <p className="font-body text-sm text-[#A9B4C2]">
                    Dimensionless parameter characterizing crack growth rate sensitivity to stress intensity factor range.
                  </p>
                </div>
                <div className="bg-[#1A1D21] p-4 rounded-lg border-l-4 border-[#DC2626]">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-heading text-lg font-bold text-[#E8E9EB]">Paris Coefficient (C)</h4>
                    <div className="font-heading text-3xl font-bold text-[#DC2626]">6.15×10⁻¹⁵</div>
                  </div>
                  <p className="font-body text-sm text-[#A9B4C2]">
                    Units: mm/cycle / (MPa√m)ᵐ. Material-specific constant scaling crack growth rate.
                  </p>
                </div>
              </div>
              <div className="bg-[#1A1D21] p-4 rounded-lg">
                <div className="font-caption text-sm text-[#6B7885] mb-2">FINAL PARIS LAW EQUATION</div>
                <div className="font-heading text-2xl text-[#DC2626] text-center">
                  da/dN = 6.15×10⁻¹⁵(ΔK)⁸·⁷⁸
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Physical Interpretation */}
        <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-7 h-7 text-[#DC2626]" />
              </div>
              <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                Physical Interpretation
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="font-body text-base text-[#A9B4C2] leading-relaxed mb-6">
              The relatively <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">high Paris exponent (m = 8.78)</span>{' '}
              indicates strong sensitivity of crack growth rate to changes in stress intensity factor range. 
              This non-linear relationship means <strong className="text-[#E8E9EB]">small increases in ΔK produce substantial acceleration</strong>{' '}
              in crack propagation, with critical implications for structural integrity assessments.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-[#1A1D21] p-4 rounded-lg text-center">
                <div className="font-heading text-3xl font-bold text-[#DC2626] mb-2">0.9876</div>
                <div className="font-caption text-sm text-[#6B7885]">R-squared (excellent fit)</div>
              </div>
              <div className="bg-[#1A1D21] p-4 rounded-lg text-center">
                <div className="font-heading text-3xl font-bold text-[#DC2626] mb-2">8.78</div>
                <div className="font-caption text-sm text-[#6B7885]">Paris Exponent (dimensionless)</div>
              </div>
              <div className="bg-[#1A1D21] p-4 rounded-lg text-center">
                <div className="font-heading text-3xl font-bold text-[#DC2626] mb-2">6.15e-15</div>
                <div className="font-caption text-sm text-[#6B7885]">Paris Coefficient</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
