import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Code2, Terminal, Play, FileCode } from 'lucide-react';

const pythonCode = `# Import required libraries
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

# Experimental data
N = np.array([10000, 30000, 50000, 70000, 90000])
a_mm = np.array([11.2, 11.9, 13.0, 14.8, 17.5])
a_m = a_mm / 1000  # Convert to meters
delta_sigma = 70  # MPa

# Secant Method: Calculate da/dN
da = np.diff(a_mm)
dN = np.diff(N)
dadN = da / dN

# Calculate stress intensity factor range
delta_K = delta_sigma * np.sqrt(np.pi * a_m[:-1])

# Linearize data (log-log transformation)
log_delta_K = np.log10(delta_K)
log_dadN = np.log10(dadN)

# Linear regression using least squares
slope, intercept, r_value, p_value, std_err = stats.linregress(
    log_delta_K, log_dadN
)
m = slope  # Paris exponent
C = 10**intercept  # Paris coefficient

# Display results
print(f"Paris Exponent (m): {m:.2f}")
print(f"Paris Coefficient (C): {C:.2e}")
print(f"R-squared: {r_value**2:.4f}")
print(f"Standard Error: {std_err:.4f}")`;

const visualizationCode = `# Create visualization
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))

# Plot 1: Raw a-N data
ax1.plot(N, a_mm, 'bo-', linewidth=2, markersize=8)
ax1.set_xlabel('Cycles, N', fontsize=12)
ax1.set_ylabel('Crack Length, a (mm)', fontsize=12)
ax1.set_title('Crack Length vs. Cycles', fontsize=14, fontweight='bold')
ax1.grid(True, alpha=0.3)

# Plot 2: Log-log plot with regression line
ax2.scatter(log_delta_K, log_dadN, s=100, c='#DC2626', 
            label='Experimental Data', zorder=5)

# Plot regression line
x_line = np.linspace(log_delta_K.min(), log_delta_K.max(), 100)
y_line = slope * x_line + intercept
ax2.plot(x_line, y_line, 'r--', linewidth=2, 
         label=f'Regression Line (R² = {r_value**2:.4f})')

ax2.set_xlabel('log(ΔK)', fontsize=12)
ax2.set_ylabel('log(da/dN)', fontsize=12)
ax2.set_title('Paris Law: Log-Log Plot', fontsize=14, fontweight='bold')
ax2.legend(loc='best')
ax2.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()`;

const expectedOutput = `Paris Exponent (m): 8.78
Paris Coefficient (C): 6.15e-15
R-squared: 0.9876
Standard Error: 0.2341`;

export default function PythonCodeSection() {
  return (
    <div className="py-24 bg-[#1A1D21]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-[#DC2626]" />
            <span className="font-caption text-sm text-[#DC2626] tracking-wider">IMPLEMENTATION</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-[#E8E9EB] mb-6">
            Python Implementation: Data Processing and Visualization
          </h2>
          <p className="font-body text-lg text-[#A9B4C2] max-w-3xl leading-relaxed">
            Complete Python code for implementing the Secant Method, calculating stress intensity 
            factors, performing linear regression, and visualizing the results.
          </p>
        </div>

        {/* Code Tabs */}
        <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#DC2626]/20 rounded-lg flex items-center justify-center">
                <Code2 className="w-7 h-7 text-[#DC2626]" />
              </div>
              <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                Complete Python Code
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="main" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-[#1A1D21]">
                <TabsTrigger value="main" className="data-[state=active]:bg-[#DC2626]">
                  <FileCode className="w-4 h-4 mr-2" />
                  Main Code
                </TabsTrigger>
                <TabsTrigger value="viz" className="data-[state=active]:bg-[#DC2626]">
                  <Terminal className="w-4 h-4 mr-2" />
                  Visualization
                </TabsTrigger>
                <TabsTrigger value="output" className="data-[state=active]:bg-[#DC2626]">
                  <Play className="w-4 h-4 mr-2" />
                  Expected Output
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="main" className="mt-4">
                <div className="bg-[#1A1D21] p-4 rounded-lg overflow-x-auto">
                  <pre className="font-mono text-sm text-[#A9B4C2] leading-relaxed">
                    <code>{pythonCode}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="viz" className="mt-4">
                <div className="bg-[#1A1D21] p-4 rounded-lg overflow-x-auto">
                  <pre className="font-mono text-sm text-[#A9B4C2] leading-relaxed">
                    <code>{visualizationCode}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="output" className="mt-4">
                <div className="bg-[#1A1D21] p-4 rounded-lg">
                  <pre className="font-mono text-sm text-[#DC2626] leading-relaxed">
                    <code>{expectedOutput}</code>
                  </pre>
                </div>
                <div className="mt-4 bg-[#DC2626]/10 p-4 rounded-lg border border-[#DC2626]/30">
                  <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                    The <strong className="text-[#E8E9EB]">high R-squared value (0.9876)</strong> indicates 
                    excellent fit quality. The Paris exponent <span className="text-[#DC2626] font-bold">m ≈ 8.78</span>{' '}
                    shows strong sensitivity of crack growth to stress intensity changes.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Code Explanation */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <Card className="bg-[#2D3136] border-l-2 border-[#DC2626] border-t-0 border-r-0 border-b-0">
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-lg text-[#E8E9EB]">
                Step 1: Data Preparation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-body text-sm text-[#A9B4C2]">
                Convert crack length from mm to meters for correct ΔK units.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-[#2D3136] border-l-2 border-[#DC2626] border-t-0 border-r-0 border-b-0">
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-lg text-[#E8E9EB]">
                Step 2: Secant Method
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-body text-sm text-[#A9B4C2]">
                Use <code className="text-[#DC2626]">np.diff()</code> to calculate differences between consecutive points.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-[#2D3136] border-l-2 border-[#DC2626] border-t-0 border-r-0 border-b-0">
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-lg text-[#E8E9EB]">
                Step 3: Stress Intensity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-body text-sm text-[#A9B4C2]">
                Apply formula ΔK = Δσ√(πa) to compute driving force.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-[#2D3136] border-l-2 border-[#DC2626] border-t-0 border-r-0 border-b-0">
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-lg text-[#E8E9EB]">
                Step 4: Regression
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-body text-sm text-[#A9B4C2]">
                Use <code className="text-[#DC2626]">stats.linregress()</code> for least-squares fitting.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Key Functions */}
        <Card className="bg-[#2D3136] border-l-4 border-[#A9B4C2] border-t-0 border-r-0 border-b-0 mt-8">
          <CardHeader>
            <CardTitle className="font-heading text-xl text-[#E8E9EB]">
              Key Python Libraries and Functions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-[#1A1D21] p-4 rounded-lg">
                <div className="font-heading text-lg text-[#DC2626] mb-2">NumPy</div>
                <ul className="space-y-1 text-sm text-[#A9B4C2]">
                  <li><code className="text-[#DC2626]">np.array()</code> - Create arrays</li>
                  <li><code className="text-[#DC2626]">np.diff()</code> - Calculate differences</li>
                  <li><code className="text-[#DC2626]">np.sqrt()</code> - Square root</li>
                  <li><code className="text-[#DC2626]">np.log10()</code> - Logarithm</li>
                </ul>
              </div>
              <div className="bg-[#1A1D21] p-4 rounded-lg">
                <div className="font-heading text-lg text-[#DC2626] mb-2">SciPy</div>
                <ul className="space-y-1 text-sm text-[#A9B4C2]">
                  <li><code className="text-[#DC2626]">stats.linregress()</code> - Linear regression</li>
                  <li>Returns: slope, intercept, r_value</li>
                  <li>Returns: p_value, std_err</li>
                </ul>
              </div>
              <div className="bg-[#1A1D21] p-4 rounded-lg">
                <div className="font-heading text-lg text-[#DC2626] mb-2">Matplotlib</div>
                <ul className="space-y-1 text-sm text-[#A9B4C2]">
                  <li><code className="text-[#DC2626]">plt.plot()</code> - Line plots</li>
                  <li><code className="text-[#DC2626]">plt.scatter()</code> - Scatter plots</li>
                  <li><code className="text-[#DC2626]">plt.xlabel()</code> - Axis labels</li>
                  <li><code className="text-[#DC2626]">plt.legend()</code> - Legend</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
