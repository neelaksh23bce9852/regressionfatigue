import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, TrendingUp, Target, Zap } from 'lucide-react';

export default function IntroductionSection() {
  return (
    <div className="py-24 bg-[#1A1D21]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-[#DC2626]" />
            <span className="font-caption text-sm text-[#DC2626] tracking-wider">FOUNDATIONS</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-[#E8E9EB] mb-6">
            Introduction to Regression and Fatigue Analysis
          </h2>
          <p className="font-body text-lg text-[#A9B4C2] max-w-3xl leading-relaxed">
            Understanding the fundamental concepts of regression analysis and fatigue in materials, 
            and how statistical modeling techniques are applied to predict material behavior under cyclic loading.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Understanding Fatigue */}
          <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                  <Activity className="w-7 h-7 text-[#DC2626]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Understanding Fatigue
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                <strong className="text-[#E8E9EB]">Fatigue</strong> is the progressive structural damage 
                that occurs when a material is subjected to{' '}
                <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">repeated cyclic loading</span>. 
                Unlike static failure, fatigue happens at stress levels significantly lower than the 
                material's ultimate tensile strength.
              </p>
              <div className="bg-[#1A1D21] p-4 rounded-lg">
                <h4 className="font-caption text-sm text-[#6B7885] mb-3">KEY CHARACTERISTICS</h4>
                <ul className="space-y-2 text-base text-[#A9B4C2]">
                  <li className="flex items-start gap-2">
                    <i className="fas fa-angle-right text-[#DC2626] mt-1" />
                    <span>Initiates at stress concentrators (notches, defects)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="fas fa-angle-right text-[#DC2626] mt-1" />
                    <span>Progresses through crack nucleation and growth</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="fas fa-angle-right text-[#DC2626] mt-1" />
                    <span>Failure occurs suddenly with little warning</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Why Regression Analysis */}
          <Card className="bg-[#2D3136] border-l-4 border-[#A9B4C2] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#A9B4C2]/20 rounded-lg flex items-center justify-center">
                  <Target className="w-7 h-7 text-[#A9B4C2]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Why Regression Analysis?
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                Regression analysis provides the{' '}
                <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">mathematical framework</span>{' '}
                to quantify relationships between variables in fatigue studies. It enables engineers 
                to predict crack growth rates based on measurable parameters like stress intensity.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1A1D21] p-4 rounded-lg text-center">
                  <div className="font-heading text-3xl font-bold text-[#DC2626]">85%</div>
                  <div className="font-caption text-sm text-[#6B7885]">Structural failures due to fatigue</div>
                </div>
                <div className="bg-[#1A1D21] p-4 rounded-lg text-center">
                  <div className="font-heading text-3xl font-bold text-[#DC2626]">10⁶-10⁸</div>
                  <div className="font-caption text-sm text-[#6B7885]">Cycles to failure</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Linear Regression Fundamentals */}
          <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-[#DC2626]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Linear Regression Fundamentals
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                <strong className="text-[#E8E9EB]">Linear regression</strong> models the relationship 
                between a dependent variable y and one or more independent variables X by fitting a{' '}
                <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">linear equation</span>{' '}
                to observed data.
              </p>
              <div className="bg-[#1A1D21] p-4 rounded-lg">
                <div className="font-caption text-sm text-[#6B7885] mb-2">GENERAL FORM</div>
                <div className="font-heading text-xl text-[#DC2626] text-center">
                  y = β₀ + β₁X₁ + β₂X₂ + ... + ε
                </div>
              </div>
              <div className="space-y-2 text-base text-[#A9B4C2]">
                <div className="flex items-start gap-2">
                  <span className="font-heading text-[#DC2626] font-bold">β₀:</span>
                  <span>Intercept (value when all X = 0)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-heading text-[#DC2626] font-bold">β₁, β₂:</span>
                  <span>Coefficients representing change in y per unit change in X</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-heading text-[#DC2626] font-bold">ε:</span>
                  <span>Error term (unexplained variance)</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Application to Fatigue */}
          <Card className="bg-[#2D3136] border-l-4 border-[#A9B4C2] border-t-0 border-r-0 border-b-0">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#A9B4C2]/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-7 h-7 text-[#A9B4C2]" />
                </div>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Application to Fatigue Analysis
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                In fracture mechanics, we apply linear regression to the{' '}
                <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">log-log transformed</span>{' '}
                Paris-Erdogan equation:
              </p>
              <div className="bg-[#1A1D21] p-4 rounded-lg">
                <div className="font-heading text-lg text-[#DC2626] text-center">
                  log(da/dN) = m·log(ΔK) + log(C)
                </div>
              </div>
              <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                This linearization allows us to determine the{' '}
                <strong className="text-[#E8E9EB]">Paris exponent (m)</strong> and{' '}
                <strong className="text-[#E8E9EB]">Paris coefficient (C)</strong> through standard 
                least-squares regression, characterizing material-specific crack growth behavior.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
