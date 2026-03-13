import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Brain, Users, GitBranch, Network, Target } from 'lucide-react';

export default function MLConceptsSection() {
  return (
    <div className="py-24 bg-[#1A1D21]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-[#DC2626]" />
            <span className="font-caption text-sm text-[#DC2626] tracking-wider">MACHINE LEARNING CONCEPTS</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-[#E8E9EB] mb-6">
            Machine Learning Fundamentals
          </h2>
          <p className="font-body text-lg text-[#A9B4C2] max-w-3xl leading-relaxed">
            Comprehensive overview of machine learning concepts including supervised and unsupervised 
            learning, Support Vector Machines, K-Nearest Neighbors, and ensemble methods.
          </p>
        </div>

        {/* ML Concepts Tabs */}
        <Tabs defaultValue="linear" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 bg-[#2D3136] mb-8">
            <TabsTrigger value="linear" className="data-[state=active]:bg-[#DC2626]">
              <Target className="w-4 h-4 mr-2" />
              Linear Regression
            </TabsTrigger>
            <TabsTrigger value="supervised" className="data-[state=active]:bg-[#DC2626]">
              <Users className="w-4 h-4 mr-2" />
              Supervised vs Unsupervised
            </TabsTrigger>
            <TabsTrigger value="svm" className="data-[state=active]:bg-[#DC2626]">
              <Brain className="w-4 h-4 mr-2" />
              SVM
            </TabsTrigger>
            <TabsTrigger value="knn" className="data-[state=active]:bg-[#DC2626]">
              <Network className="w-4 h-4 mr-2" />
              KNN
            </TabsTrigger>
            <TabsTrigger value="trees" className="data-[state=active]:bg-[#DC2626]">
              <GitBranch className="w-4 h-4 mr-2" />
              Decision Trees
            </TabsTrigger>
          </TabsList>

          {/* Linear Regression */}
          <TabsContent value="linear">
            <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
              <CardHeader>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Linear Regression Fundamentals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                  <strong className="text-[#E8E9EB]">Linear Regression</strong> is a{' '}
                  <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">supervised learning algorithm</span>{' '}
                  that models the relationship between a dependent variable (target) and one or more 
                  independent variables (features) by fitting a linear equation to observed data.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[#1A1D21] p-4 rounded-lg">
                    <div className="font-caption text-sm text-[#6B7885] mb-2">MATHEMATICAL FORMULATION</div>
                    <div className="font-heading text-xl text-[#DC2626] text-center mb-3">
                      y = Xβ + ε
                    </div>
                    <div className="space-y-1 text-sm text-[#A9B4C2]">
                      <div><span className="text-[#DC2626] font-bold">y:</span> n×1 vector of observed responses</div>
                      <div><span className="text-[#DC2626] font-bold">X:</span> n×p design matrix of features</div>
                      <div><span className="text-[#DC2626] font-bold">β:</span> p×1 vector of coefficients</div>
                      <div><span className="text-[#DC2626] font-bold">ε:</span> n×1 vector of errors (noise)</div>
                    </div>
                  </div>
                  <div className="bg-[#1A1D21] p-4 rounded-lg">
                    <div className="font-caption text-sm text-[#6B7885] mb-2">KEY ASSUMPTIONS</div>
                    <ul className="space-y-1 text-sm text-[#A9B4C2]">
                      <li>1. Linearity: Relationship between X and y is linear</li>
                      <li>2. Independence: Observations are independent</li>
                      <li>3. Homoscedasticity: Constant error variance</li>
                      <li>4. Normality: Errors are normally distributed</li>
                    </ul>
                  </div>
                </div>
                <div className="bg-[#1A1D21] p-4 rounded-lg">
                  <div className="font-caption text-sm text-[#6B7885] mb-2">EVALUATION METRICS</div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <div className="font-heading text-lg text-[#DC2626]">R-Squared (R²)</div>
                      <div className="text-sm text-[#A9B4C2]">Proportion of variance explained</div>
                    </div>
                    <div>
                      <div className="font-heading text-lg text-[#DC2626]">MSE</div>
                      <div className="text-sm text-[#A9B4C2]">Mean Squared Error</div>
                    </div>
                    <div>
                      <div className="font-heading text-lg text-[#DC2626]">RMSE</div>
                      <div className="text-sm text-[#A9B4C2]">Root Mean Squared Error</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Supervised vs Unsupervised */}
          <TabsContent value="supervised">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-[#E8E9EB]">
                    Supervised Learning
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                    <strong className="text-[#E8E9EB]">Supervised learning</strong> algorithms learn from{' '}
                    <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">labeled training data</span>, 
                    where each example includes input features and the corresponding correct output (target).
                  </p>
                  <div className="bg-[#1A1D21] p-4 rounded-lg">
                    <div className="font-caption text-sm text-[#6B7885] mb-2">CHARACTERISTICS</div>
                    <ul className="space-y-1 text-sm text-[#A9B4C2]">
                      <li>• Requires labeled dataset with ground truth</li>
                      <li>• Learns from known input-output pairs</li>
                      <li>• Evaluated on prediction accuracy</li>
                      <li>• Two main types: classification & regression</li>
                    </ul>
                  </div>
                  <div className="bg-[#1A1D21] p-4 rounded-lg">
                    <div className="font-caption text-sm text-[#DC2626] mb-2">EXAMPLES</div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-[#DC2626]/20 rounded text-sm text-[#A9B4C2]">Linear Regression</span>
                      <span className="px-2 py-1 bg-[#DC2626]/20 rounded text-sm text-[#A9B4C2]">Logistic Regression</span>
                      <span className="px-2 py-1 bg-[#DC2626]/20 rounded text-sm text-[#A9B4C2]">Decision Trees</span>
                      <span className="px-2 py-1 bg-[#DC2626]/20 rounded text-sm text-[#A9B4C2]">SVM</span>
                      <span className="px-2 py-1 bg-[#DC2626]/20 rounded text-sm text-[#A9B4C2]">Neural Networks</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#2D3136] border-l-4 border-[#A9B4C2] border-t-0 border-r-0 border-b-0">
                <CardHeader>
                  <CardTitle className="font-heading text-xl text-[#E8E9EB]">
                    Unsupervised Learning
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                    <strong className="text-[#E8E9EB]">Unsupervised learning</strong> works with{' '}
                    <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">unlabeled data</span>, 
                    discovering hidden patterns, structures, or relationships without predefined output categories.
                  </p>
                  <div className="bg-[#1A1D21] p-4 rounded-lg">
                    <div className="font-caption text-sm text-[#6B7885] mb-2">CHARACTERISTICS</div>
                    <ul className="space-y-1 text-sm text-[#A9B4C2]">
                      <li>• Works with unlabeled data only</li>
                      <li>• Discovers hidden patterns autonomously</li>
                      <li>• No ground truth for direct evaluation</li>
                      <li>• Exploratory data analysis focus</li>
                    </ul>
                  </div>
                  <div className="bg-[#1A1D21] p-4 rounded-lg">
                    <div className="font-caption text-sm text-[#DC2626] mb-2">EXAMPLES</div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-[#A9B4C2]/20 rounded text-sm text-[#A9B4C2]">K-Means</span>
                      <span className="px-2 py-1 bg-[#A9B4C2]/20 rounded text-sm text-[#A9B4C2]">Hierarchical Clustering</span>
                      <span className="px-2 py-1 bg-[#A9B4C2]/20 rounded text-sm text-[#A9B4C2]">PCA</span>
                      <span className="px-2 py-1 bg-[#A9B4C2]/20 rounded text-sm text-[#A9B4C2]">t-SNE</span>
                      <span className="px-2 py-1 bg-[#A9B4C2]/20 rounded text-sm text-[#A9B4C2]">Autoencoders</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* SVM */}
          <TabsContent value="svm">
            <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
              <CardHeader>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Support Vector Machine (SVM)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                  <strong className="text-[#E8E9EB]">Support Vector Machine (SVM)</strong> finds the{' '}
                  <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">optimal hyperplane</span> that 
                  best separates data points of different classes (classification) or fits the data 
                  with maximum margin (regression).
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[#1A1D21] p-4 rounded-lg">
                    <div className="font-caption text-sm text-[#6B7885] mb-2">MAXIMUM MARGIN PRINCIPLE</div>
                    <p className="text-sm text-[#A9B4C2] mb-3">
                      SVM maximizes the distance (margin) between the decision boundary and the nearest 
                      data points from each class, called <strong className="text-[#E8E9EB]">support vectors</strong>.
                    </p>
                    <div className="font-heading text-lg text-[#DC2626] text-center">
                      minimize: ½||w||²
                    </div>
                  </div>
                  <div className="bg-[#1A1D21] p-4 rounded-lg">
                    <div className="font-caption text-sm text-[#6B7885] mb-2">KERNEL TRICK</div>
                    <p className="text-sm text-[#A9B4C2] mb-3">
                      For <span className="text-[#DC2626]">non-linear problems</span>, SVM uses kernel 
                      functions to implicitly map data into higher-dimensional space.
                    </p>
                    <div className="space-y-1 text-sm text-[#A9B4C2]">
                      <div><span className="text-[#DC2626]">Linear:</span> K(x,y) = x·y</div>
                      <div><span className="text-[#DC2626]">Polynomial:</span> K(x,y) = (γx·y + r)ᵈ</div>
                      <div><span className="text-[#DC2626]">RBF:</span> K(x,y) = exp(-γ||x-y||²)</div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#1A1D21] p-4 rounded-lg">
                  <div className="font-caption text-sm text-[#6B7885] mb-2">HARD VS SOFT MARGIN</div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <div className="font-heading text-base text-[#E8E9EB] mb-1">Hard Margin</div>
                      <p className="text-sm text-[#A9B4C2]">Requires perfect separation. Only works with linearly separable data. Sensitive to outliers.</p>
                    </div>
                    <div>
                      <div className="font-heading text-base text-[#E8E9EB] mb-1">Soft Margin (C-SVM)</div>
                      <p className="text-sm text-[#A9B4C2]">Allows some misclassifications. Parameter C controls trade-off. More robust to noise.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* KNN */}
          <TabsContent value="knn">
            <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
              <CardHeader>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  K-Nearest Neighbors (KNN)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                  <strong className="text-[#E8E9EB]">K-Nearest Neighbors (KNN)</strong> is a{' '}
                  <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">non-parametric, instance-based</span>{' '}
                  learning algorithm that classifies or predicts based on the k closest training examples 
                  in the feature space.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[#1A1D21] p-4 rounded-lg">
                    <div className="font-caption text-sm text-[#6B7885] mb-2">HOW KNN WORKS</div>
                    <ol className="space-y-1 text-sm text-[#A9B4C2] list-decimal list-inside">
                      <li>Calculate distance between query point and all training points</li>
                      <li>Select k nearest neighbors based on distance</li>
                      <li>For classification: majority vote of neighbors' classes</li>
                      <li>For regression: average of neighbors' values</li>
                    </ol>
                  </div>
                  <div className="bg-[#1A1D21] p-4 rounded-lg">
                    <div className="font-caption text-sm text-[#6B7885] mb-2">DISTANCE METRICS</div>
                    <div className="space-y-2 text-sm text-[#A9B4C2]">
                      <div>
                        <span className="text-[#DC2626] font-bold">Euclidean (L2):</span> d(x,y) = √Σ(xᵢ - yᵢ)²
                      </div>
                      <div>
                        <span className="text-[#DC2626] font-bold">Manhattan (L1):</span> d(x,y) = Σ|xᵢ - yᵢ|
                      </div>
                      <div>
                        <span className="text-[#DC2626] font-bold">Minkowski:</span> d(x,y) = (Σ|xᵢ - yᵢ|ᵖ)^(1/p)
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#1A1D21] p-4 rounded-lg">
                  <div className="font-caption text-sm text-[#6B7885] mb-2">CHOOSING THE K VALUE</div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <div className="font-heading text-base text-[#E8E9EB] mb-1">Small k (k=1, 3)</div>
                      <p className="text-sm text-[#A9B4C2]">High variance, low bias. Captures local patterns but sensitive to noise.</p>
                    </div>
                    <div>
                      <div className="font-heading text-base text-[#E8E9EB] mb-1">Large k (k=15, 25)</div>
                      <p className="text-sm text-[#A9B4C2]">Low variance, high bias. Smoother boundaries but may miss local patterns.</p>
                    </div>
                    <div>
                      <div className="font-heading text-base text-[#E8E9EB] mb-1">Optimal k</div>
                      <p className="text-sm text-[#A9B4C2]">Determined through cross-validation. Common values: 3, 5, 7, 10.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Decision Trees */}
          <TabsContent value="trees">
            <Card className="bg-[#2D3136] border-l-4 border-[#DC2626] border-t-0 border-r-0 border-b-0">
              <CardHeader>
                <CardTitle className="font-heading text-2xl text-[#E8E9EB]">
                  Decision Trees and Random Forest
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-heading text-xl text-[#E8E9EB]">Decision Trees</h4>
                    <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                      <strong className="text-[#E8E9EB]">Decision Trees</strong> are{' '}
                      <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">interpretable models</span> that 
                      recursively split data based on feature values, creating a tree-like structure of decisions.
                    </p>
                    <div className="bg-[#1A1D21] p-4 rounded-lg">
                      <div className="font-caption text-sm text-[#6B7885] mb-2">TREE STRUCTURE</div>
                      <ul className="space-y-1 text-sm text-[#A9B4C2]">
                        <li>• <strong className="text-[#E8E9EB]">Root Node:</strong> Starting point with all data</li>
                        <li>• <strong className="text-[#E8E9EB]">Internal Nodes:</strong> Decision points on features</li>
                        <li>• <strong className="text-[#E8E9EB]">Leaf Nodes:</strong> Final predictions/classes</li>
                        <li>• <strong className="text-[#E8E9EB]">Branches:</strong> Outcomes of decisions</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-heading text-xl text-[#E8E9EB]">Random Forest</h4>
                    <p className="font-body text-base text-[#A9B4C2] leading-relaxed">
                      <strong className="text-[#E8E9EB]">Random Forest</strong> is an{' '}
                      <span className="bg-[#DC2626]/20 text-[#DC2626] px-1">ensemble method</span> that 
                      combines multiple decision trees to improve accuracy and robustness through bagging.
                    </p>
                    <div className="bg-[#1A1D21] p-4 rounded-lg">
                      <div className="font-caption text-sm text-[#6B7885] mb-2">HOW RANDOM FOREST WORKS</div>
                      <ol className="space-y-1 text-sm text-[#A9B4C2] list-decimal list-inside">
                        <li>Create B bootstrap samples from training data</li>
                        <li>Train a decision tree on each bootstrap sample</li>
                        <li>At each split, randomly select m features (m &lt;&lt; p)</li>
                        <li>Find best split among selected features only</li>
                        <li>Aggregate predictions: majority vote or average</li>
                      </ol>
                    </div>
                  </div>
                </div>
                <div className="bg-[#1A1D21] p-4 rounded-lg">
                  <div className="font-caption text-sm text-[#6B7885] mb-2">KEY PARAMETERS & FEATURE IMPORTANCE</div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <div className="space-y-1 text-sm text-[#A9B4C2]">
                        <div><span className="text-[#DC2626]">n_estimators:</span> Number of trees (100-500)</div>
                        <div><span className="text-[#DC2626]">max_features:</span> Features per split (√p)</div>
                        <div><span className="text-[#DC2626]">max_depth:</span> Maximum tree depth</div>
                        <div><span className="text-[#DC2626]">min_samples_split:</span> Min samples to split</div>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-[#A9B4C2]">
                        Random Forest provides <span className="text-[#DC2626]">feature importance scores</span> based 
                        on how much each feature contributes to reducing impurity across all trees.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
