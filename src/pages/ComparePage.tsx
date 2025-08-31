import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import { 
  Plus, 
  X, 
  CheckCircle, 
  TrendingUp, 
  Eye, 
  Heart,
  Users,
  DollarSign,
  Target,
  Award
} from 'lucide-react';

const ComparePage = () => {
  const [selectedInfluencers, setSelectedInfluencers] = useState([
    {
      id: 1,
      name: "Alex Rodriguez",
      username: "@alexfitness",
      platform: "Instagram",
      profileImage: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150",
      followers: "2.4M",
      engagementRate: "4.2%",
      avgLikes: "98K",
      avgComments: "2.1K",
      estimatedCost: "$5,200",
      matchingScore: 92,
      growth: "+15%",
      audienceQuality: "Excellent",
      verified: true
    },
    {
      id: 2,
      name: "Sophie Chen",
      username: "@sophiebeauty",
      platform: "TikTok",
      profileImage: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150",
      followers: "1.8M",
      engagementRate: "6.8%",
      avgLikes: "125K",
      avgComments: "3.4K",
      estimatedCost: "$3,400",
      matchingScore: 87,
      growth: "+22%",
      audienceQuality: "Very Good",
      verified: true
    },
    {
      id: 3,
      name: "Marcus Johnson",
      username: "@marcus_tech",
      platform: "YouTube",
      profileImage: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
      followers: "856K",
      engagementRate: "5.1%",
      avgLikes: "42K",
      avgComments: "1.8K",
      estimatedCost: "$2,800",
      matchingScore: 78,
      growth: "+8%",
      audienceQuality: "Good",
      verified: false
    }
  ]);

  const removeInfluencer = (id: number) => {
    setSelectedInfluencers(prev => prev.filter(inf => inf.id !== id));
  };

  const metrics = [
    { key: 'followers', label: 'Followers', icon: <Users className="h-4 w-4" /> },
    { key: 'engagementRate', label: 'Engagement Rate', icon: <Heart className="h-4 w-4" /> },
    { key: 'avgLikes', label: 'Avg. Likes', icon: <Heart className="h-4 w-4" /> },
    { key: 'avgComments', label: 'Avg. Comments', icon: <Eye className="h-4 w-4" /> },
    { key: 'estimatedCost', label: 'Estimated Cost', icon: <DollarSign className="h-4 w-4" /> },
    { key: 'matchingScore', label: 'Matching Score', icon: <Target className="h-4 w-4" /> },
    { key: 'growth', label: 'Growth Rate', icon: <TrendingUp className="h-4 w-4" /> },
    { key: 'audienceQuality', label: 'Audience Quality', icon: <Award className="h-4 w-4" /> }
  ];

  const getBestValue = (metric: string) => {
    switch (metric) {
      case 'engagementRate':
      case 'matchingScore':
      case 'growth':
        return Math.max(...selectedInfluencers.map(inf => 
          metric === 'engagementRate' ? parseFloat(inf.engagementRate) :
          metric === 'matchingScore' ? inf.matchingScore :
          parseFloat(inf.growth)
        ));
      case 'estimatedCost':
        return Math.min(...selectedInfluencers.map(inf => parseFloat(inf.estimatedCost.replace(/[$,]/g, ''))));
      default:
        return null;
    }
  };

  const isHighlighted = (influencer: any, metric: string) => {
    const bestValue = getBestValue(metric);
    if (!bestValue) return false;
    
    const value = metric === 'engagementRate' ? parseFloat(influencer.engagementRate) :
                  metric === 'matchingScore' ? influencer.matchingScore :
                  metric === 'growth' ? parseFloat(influencer.growth) :
                  metric === 'estimatedCost' ? parseFloat(influencer.estimatedCost.replace(/[$,]/g, '')) :
                  null;
    
    return value === bestValue;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Compare Influencers</h1>
          <p className="text-gray-600">Side-by-side comparison to help you make the best choice</p>
        </div>

        {selectedInfluencers.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No influencers selected</h3>
              <p className="text-gray-600 mb-6">Add influencers from the dashboard to start comparing</p>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Browse Influencers
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Table Header */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-4 font-medium text-gray-900 w-48">Influencer</th>
                    {selectedInfluencers.map(influencer => (
                      <th key={influencer.id} className="text-center p-4 font-medium text-gray-900 min-w-48">
                        <div className="flex items-center justify-center space-x-2">
                          <img
                            src={influencer.profileImage}
                            alt={influencer.name}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                          <div className="text-left">
                            <div className="flex items-center space-x-1">
                              <span className="text-sm font-medium">{influencer.name}</span>
                              {influencer.verified && (
                                <CheckCircle className="h-4 w-4 text-blue-500" />
                              )}
                            </div>
                            <div className="text-xs text-gray-500">{influencer.username}</div>
                          </div>
                          <button
                            onClick={() => removeInfluencer(influencer.id)}
                            className="p-1 hover:bg-gray-200 rounded-full"
                          >
                            <X className="h-4 w-4 text-gray-400" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {metrics.map((metric, index) => (
                    <tr key={metric.key} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="p-4 font-medium text-gray-900">
                        <div className="flex items-center space-x-2">
                          {metric.icon}
                          <span>{metric.label}</span>
                        </div>
                      </td>
                      {selectedInfluencers.map(influencer => (
                        <td key={influencer.id} className="p-4 text-center">
                          <div className={`inline-block px-3 py-1 rounded-lg ${
                            isHighlighted(influencer, metric.key) 
                              ? 'bg-green-100 text-green-800 font-semibold' 
                              : 'text-gray-900'
                          }`}>
                            {metric.key === 'matchingScore' 
                              ? `${influencer[metric.key]}%`
                              : influencer[metric.key as keyof typeof influencer]}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Action Buttons */}
            <div className="p-6 bg-gray-50 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Contact Selected
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  Export Comparison
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  Save to Project
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add More Section */}
        {selectedInfluencers.length > 0 && selectedInfluencers.length < 5 && (
          <div className="mt-8 bg-blue-50 border-2 border-dashed border-blue-300 rounded-xl p-8 text-center">
            <div className="max-w-md mx-auto">
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Add More Influencers</h3>
              <p className="text-gray-600 mb-4">You can compare up to 5 influencers at once</p>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Browse More
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparePage;