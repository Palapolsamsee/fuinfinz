import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  CheckCircle, 
  Eye,
  TrendingUp,
  Plus
} from 'lucide-react';

interface Influencer {
  id: number;
  name: string;
  username: string;
  platform: string;
  profileImage: string;
  followers: string;
  engagementRate: string;
  estimatedCost: string;
  categories: string[];
  verified: boolean;
}

interface InfluencerCardProps {
  influencer: Influencer;
}

const InfluencerCard: React.FC<InfluencerCardProps> = ({ influencer }) => {
  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'Instagram': return 'bg-pink-500';
      case 'TikTok': return 'bg-black';
      case 'YouTube': return 'bg-red-500';
      case 'Facebook': return 'bg-blue-600';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 hover:scale-[1.02] group">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={influencer.profileImage}
                alt={influencer.name}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-gray-100"
              />
              <div className={`absolute -bottom-1 -right-1 h-4 w-4 ${getPlatformColor(influencer.platform)} rounded-full border-2 border-white`}></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-1">
                <h3 className="text-sm font-semibold text-gray-900 truncate">
                  {influencer.name}
                </h3>
                {influencer.verified && (
                  <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />
                )}
              </div>
              <p className="text-xs text-gray-500 truncate">{influencer.username}</p>
            </div>
          </div>
          
          <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded-full">
            <Heart className="h-4 w-4 text-gray-400 hover:text-red-500 transition-colors" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="text-center">
            <div className="text-sm font-semibold text-gray-900">{influencer.followers}</div>
            <div className="text-xs text-gray-500">Followers</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-semibold text-green-600">{influencer.engagementRate}</div>
            <div className="text-xs text-gray-500">Engagement</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-semibold text-blue-600">{influencer.estimatedCost}</div>
            <div className="text-xs text-gray-500">Est. Cost</div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-1 mb-4">
          {influencer.categories.map(category => (
            <span
              key={category}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
            >
              {category}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            to={`/influencer/${influencer.id}`}
            className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors text-center flex items-center justify-center space-x-1"
          >
            <Eye className="h-4 w-4" />
            <span>View Profile</span>
          </Link>
          <button className="bg-gray-100 text-gray-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center justify-center">
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Growth Indicator */}
        <div className="mt-3 flex items-center justify-center space-x-1 text-xs text-green-600">
          <TrendingUp className="h-3 w-3" />
          <span>+12% growth this month</span>
        </div>
      </div>
    </div>
  );
};

export default InfluencerCard;