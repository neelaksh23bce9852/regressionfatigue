import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Lightbulb, Star, CheckCircle } from 'lucide-react';

export default function CriticalAnalysisSection() {
  return (
    <div className="py-24 bg-[#1A1D21]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-[#DC2626]" />
            <span className="font-caption text-sm text-[#DC2626] tracking-wider">CRITICAL EVALUATION</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-[#E8E9EB] mb-6">
            Critical Analysis and Engineering Implications
          </h2>
          <p className="font-body text-lg text-[#A9B4C2] max-w-3xl leading-relaxed">
            Examining the limitations of the Secant Method and linear regression approach, 
            discussing noise sensitivity and the need for more sophisticated techniques.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Secant Method Limitations */}
          <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-7 h-7 text-[#DC2626]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Secant Method Limitations
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                The Secant Method exhibits <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">extreme sensitivity to experimental noise</span>{' '}
                - a direct consequence of its fundamental characteristic: <strong className="text-[#E8E9EB]">complete absence of noise filtering</strong>.
              </p>
              <div className="bg-[#1A1D21] p-4 rounded-lg">
                <div className="font-caption text-sm text-[#6B7885] mb-3">NOISE AMPLIFICATION MECHANISM</div>
                <ul className="space-y-2 text-base text-[#A9B4C2]">
                  <li className="flex items-start gap-2">
                    <i className="fas fa-arrow-right text-[#DC2626] mt-1" />
                    <span>Random error in crack length measurements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="fas fa-arrow-right text-[#DC2626] mt-1" />
                    <span>Errors amplified during differentiation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="fas fa-arrow-right text-[#DC2626] mt-1" />
                    <span>Highly variable da/dN estimates result</span>
                  </li>
                </ul>
              </div>
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                This behavior illustrates why <strong className="text-[#E8E9EB]">ASTM E647</strong> explicitly recommends 
                the <span className="text-[#DC2626]">Incremental Polynomial Method</span>, using 2nd-degree polynomial 
                fitting over sliding 7-point windows for reliable, scatter-reduced data.
              </p>
            </CardContent>
          </Card>

          {/* Paris Law Model Constraints */}
          <Card className="bg-[#2D3136] border-l-4 border-[#A9B4C2] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#A9B4C2]/20 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-7 h-7 text-[#A9B4C2]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Paris Law Model Constraints
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                The 1st-degree polynomial regression successfully captures Region II behavior but has{' '}
                <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">inherent limitations</span>:
              </p>
              <div className="space-y-2">
                <div className="bg-[#1A1D21] p-3 rounded-lg flex items-start gap-2">
                  <i className="fas fa-times-circle text-[#DC2626] mt-1" />
                  <span className="font-body text-base text-[#A9B4C2]">Cannot represent threshold behavior (Region I)</span>
                </div>
                <div className="bg-[#1A1D21] p-3 rounded-lg flex items-start gap-2">
                  <i className="fas fa-times-circle text-[#DC2626] mt-1" />
                  <span className="font-body text-base text-[#A9B4C2]">Fails to capture unstable fracture (Region III)</span>
                </div>
                <div className="bg-[#1A1D21] p-3 rounded-lg flex items-start gap-2">
                  <i className="fas fa-times-circle text-[#DC2626] mt-1" />
                  <span className="font-body text-base text-[#A9B4C2]">No information about critical failure conditions</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recommendations */}
        <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0 mb-8">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                <Lightbulb className="w-7 h-7 text-[#DC2626]" />
              </div>
              <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                Recommendations for Serious Engineering
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-[#1A1D21] p-4 rounded-lg border-l-4 border-[#DC2626]">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-5 h-5 text-[#DC2626]" />
                  <h4 className="font-heading text-lg font-bold text-[#E8E9EB]">For Data Reduction</h4>
                </div>
                <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                  Employ the <strong className="text-[#E8E9EB]">Incremental Polynomial Method</strong> for smoothed, 
                  standard-compliant crack growth rate data with substantially reduced scatter.
                </p>
              </div>
              <div className="bg-[#1A1D21] p-4 rounded-lg border-l-4 border-[#DC2626]">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-5 h-5 text-[#DC2626]" />
                  <h4 className="font-heading text-lg font-bold text-[#E8E9EB]">For Complete Characterization</h4>
                </div>
                <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                  Implement <strong className="text-[#E8E9EB]">advanced constitutive models</strong> like high-order 
                  polynomials or the NASGRO equation, capturing the full three-region sigmoidal curve.
                </p>
              </div>
              <div className="bg-[#1A1D21] p-4 rounded-lg border-l-4 border-[#DC2626]">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-5 h-5 text-[#DC2626]" />
                  <h4 className="font-heading text-lg font-bold text-[#E8E9EB]">For Life Prediction</h4>
                </div>
                <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                  Integrate <strong className="text-[#E8E9EB]">fracture mechanics with FEA</strong> for comprehensive 
                  remaining life assessment under variable amplitude loading spectra.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Takeaways */}
        <Card className="bg-[#2D3136] border-l-4 border-[#A9B4C2] border-t-0 border-r-0 border-b-0">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#A9B4C2]/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-7 h-7 text-[#A9B4C2]" />
              </div>
              <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                Key Takeaways
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <ul className="space-y-3 text-base text-[#A9B4C2]">
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-[#DC2626] mt-1" />
                  <span>Linear regression is foundational but has limitations</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-[#DC2626] mt-1" />
                  <span>Data reduction method critically affects results</span>
                </li>
              </ul>
              <ul className="space-y-3 text-base text-[#A9B4C2]">
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-[#DC2626] mt-1" />
                  <span>Advanced models needed for complete characterization</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-[#DC2626] mt-1" />
                  <span>Engineering decisions require validated methodologies</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
