import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import { 
  Calculator, 
  DollarSign, 
  Users, 
  Eye, 
  TrendingUp,
  PieChart,
  BarChart3,
  Target
} from 'lucide-react';

const BudgetSimulation = () => {
  const [budget, setBudget] = useState(50000);
  const [campaignType, setCampaignType] = useState('mixed');
  const [duration, setDuration] = useState(30);
  const [targetAudience, setTargetAudience] = useState('18-35');

  // Calculate estimates based on budget
  const estimatedInfluencers = Math.floor(budget / 3500);
  const estimatedReach = Math.floor(budget * 45);
  const costPerEngagement = ((budget / estimatedReach) * 0.05).toFixed(2);
  const expectedEngagements = Math.floor(estimatedReach * 0.05);

  const budgetBreakdown = [
    { category: 'Micro-Influencers (10K-100K)', percentage: 40, amount: budget * 0.4, count: Math.floor((budget * 0.4) / 1500) },
    { category: 'Mid-Tier (100K-1M)', percentage: 35, amount: budget * 0.35, count: Math.floor((budget * 0.35) / 3500) },
    { category: 'Macro-Influencers (1M+)', percentage: 20, amount: budget * 0.2, count: Math.floor((budget * 0.2) / 8000) },
    { category: 'Platform Fees & Tools', percentage: 5, amount: budget * 0.05, count: 0 }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <Calculator className="h-8 w-8 mr-3 text-blue-600" />
            Budget Simulation
          </h1>
          <p className="text-gray-600">Plan your influencer marketing budget and predict campaign outcomes</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Campaign Parameters</h2>
              
              <div className="space-y-6">
                {/* Budget Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Budget
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min="1000"
                      step="1000"
                    />
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Minimum: $1,000
                  </div>
                </div>

                {/* Campaign Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Campaign Type
                  </label>
                  <div className="space-y-2">
                    {[
                      { value: 'micro', label: 'Micro-Influencers Only', desc: 'Higher engagement, lower cost' },
                      { value: 'macro', label: 'Macro-Influencers Only', desc: 'Maximum reach' },
                      { value: 'mixed', label: 'Mixed Strategy', desc: 'Balanced approach (recommended)' }
                    ].map(option => (
                      <label key={option.value} className="flex items-start cursor-pointer">
                        <input
                          type="radio"
                          name="campaignType"
                          value={option.value}
                          checked={campaignType === option.value}
                          onChange={(e) => setCampaignType(e.target.value)}
                          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                        />
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{option.label}</div>
                          <div className="text-xs text-gray-500">{option.desc}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Campaign Duration
                  </label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value={7}>1 Week</option>
                    <option value={14}>2 Weeks</option>
                    <option value={30}>1 Month</option>
                    <option value={60}>2 Months</option>
                    <option value={90}>3 Months</option>
                  </select>
                </div>

                {/* Target Audience */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Audience Age
                  </label>
                  <select
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="13-17">Gen Z (13-17)</option>
                    <option value="18-24">Young Adults (18-24)</option>
                    <option value="18-35">Millennials (18-35)</option>
                    <option value="25-44">Gen X (25-44)</option>
                    <option value="45+">45+</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{estimatedInfluencers}</div>
                <div className="text-sm text-gray-500">Influencers</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Eye className="h-6 w-6 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{formatNumber(estimatedReach)}</div>
                <div className="text-sm text-gray-500">Est. Reach</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="h-6 w-6 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{formatNumber(expectedEngagements)}</div>
                <div className="text-sm text-gray-500">Engagements</div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Target className="h-6 w-6 text-orange-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">${costPerEngagement}</div>
                <div className="text-sm text-gray-500">Cost/Engagement</div>
              </div>
            </div>

            {/* Budget Breakdown */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Budget Allocation
              </h3>
              
              <div className="space-y-4">
                {budgetBreakdown.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-900">{item.category}</span>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-900">{formatCurrency(item.amount)}</div>
                        {item.count > 0 && (
                          <div className="text-xs text-gray-500">{item.count} influencers</div>
                        )}
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{item.percentage}% of budget</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Projection */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Performance Projection
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-4">Expected Outcomes</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Impressions</span>
                      <span className="text-sm font-medium text-gray-900">{formatNumber(estimatedReach * 2.5)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Click-through Rate</span>
                      <span className="text-sm font-medium text-gray-900">2.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Website Visits</span>
                      <span className="text-sm font-medium text-gray-900">{formatNumber(Math.floor(estimatedReach * 0.028))}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Conversion Rate</span>
                      <span className="text-sm font-medium text-gray-900">3.2%</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-medium text-gray-900">Expected Sales</span>
                      <span className="text-sm font-bold text-green-600">{Math.floor(estimatedReach * 0.028 * 0.032)}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-4">ROI Analysis</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Cost per Acquisition</span>
                      <span className="text-sm font-medium text-gray-900">
                        {formatCurrency(budget / Math.floor(estimatedReach * 0.028 * 0.032))}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Estimated Revenue</span>
                      <span className="text-sm font-medium text-gray-900">
                        {formatCurrency(Math.floor(estimatedReach * 0.028 * 0.032) * 85)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">ROI</span>
                      <span className="text-sm font-medium text-green-600">
                        {(((Math.floor(estimatedReach * 0.028 * 0.032) * 85) - budget) / budget * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-sm font-medium text-gray-900">Net Profit</span>
                      <span className="text-sm font-bold text-green-600">
                        {formatCurrency((Math.floor(estimatedReach * 0.028 * 0.032) * 85) - budget)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended Strategy */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Target className="h-5 w-5 mr-2 text-blue-600" />
                Recommended Strategy
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Optimal Mix</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <div className="h-2 w-2 bg-blue-600 rounded-full mr-2"></div>
                      Focus on micro-influencers for authentic engagement
                    </li>
                    <li className="flex items-center">
                      <div className="h-2 w-2 bg-purple-600 rounded-full mr-2"></div>
                      Include 2-3 mid-tier influencers for reach
                    </li>
                    <li className="flex items-center">
                      <div className="h-2 w-2 bg-green-600 rounded-full mr-2"></div>
                      Consider 1 macro-influencer as campaign anchor
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Platform Distribution</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Instagram</span>
                      <span className="font-medium">45%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>TikTok</span>
                      <span className="font-medium">30%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>YouTube</span>
                      <span className="font-medium">25%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Dashboard */}
          <div className="lg:col-span-2 space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Campaign Overview</h3>
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Budget</span>
                    <span className="font-semibold text-gray-900">{formatCurrency(budget)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated Reach</span>
                    <span className="font-semibold text-gray-900">{formatNumber(estimatedReach)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cost per 1K Reach</span>
                    <span className="font-semibold text-gray-900">{formatCurrency(budget / (estimatedReach / 1000))}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="text-gray-600">Expected ROI</span>
                    <span className="font-bold text-green-600">
                      {(((Math.floor(estimatedReach * 0.028 * 0.032) * 85) - budget) / budget * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Engagement Forecast</h3>
                  <Heart className="h-5 w-5 text-red-500" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Engagements</span>
                    <span className="font-semibold text-gray-900">{formatNumber(expectedEngagements)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Likes</span>
                    <span className="font-semibold text-gray-900">{formatNumber(expectedEngagements * 0.8)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Comments</span>
                    <span className="font-semibold text-gray-900">{formatNumber(expectedEngagements * 0.15)}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="text-gray-600">Shares</span>
                    <span className="font-semibold text-gray-900">{formatNumber(expectedEngagements * 0.05)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Budget Breakdown Visualization */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Budget Breakdown</h3>
              
              <div className="space-y-6">
                {budgetBreakdown.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <span className="text-sm font-medium text-gray-900">{item.category}</span>
                        {item.count > 0 && (
                          <span className="text-xs text-gray-500 ml-2">({item.count} influencers)</span>
                        )}
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{formatCurrency(item.amount)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all duration-1000 ${
                          index === 0 ? 'bg-blue-500' :
                          index === 1 ? 'bg-purple-500' :
                          index === 2 ? 'bg-green-500' : 'bg-gray-400'
                        }`}
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Find Matching Influencers
              </button>
              <button className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                Export Report
              </button>
              <button className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                Save Simulation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetSimulation;