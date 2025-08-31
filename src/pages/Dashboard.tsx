import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import InfluencerCard from '../components/InfluencerCard';
import FilterSidebar from '../components/FilterSidebar';
import { Search, SlidersHorizontal } from 'lucide-react';

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('engagement');
  const [showFilters, setShowFilters] = useState(false);

  // Placeholder influencer data
  const influencers = [
    {
      id: 1,
      name: "Alex Rodriguez",
      username: "@alexfitness",
      platform: "Instagram",
      profileImage: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150",
      followers: "2.4M",
      engagementRate: "4.2%",
      estimatedCost: "$5,200",
      categories: ["Fitness", "Lifestyle"],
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
      estimatedCost: "$3,400",
      categories: ["Beauty", "Fashion"],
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
      estimatedCost: "$2,800",
      categories: ["Technology", "Reviews"],
      verified: false
    },
    {
      id: 4,
      name: "Emma Wilson",
      username: "@emmafood",
      platform: "Instagram",
      profileImage: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150",
      followers: "743K",
      engagementRate: "7.3%",
      estimatedCost: "$1,900",
      categories: ["Food", "Cooking"],
      verified: true
    },
    {
      id: 5,
      name: "David Kim",
      username: "@davidtravel",
      platform: "Instagram",
      profileImage: "https://images.pexels.com/photos/1484794/pexels-photo-1484794.jpeg?auto=compress&cs=tinysrgb&w=150",
      followers: "1.2M",
      engagementRate: "3.9%",
      estimatedCost: "$4,100",
      categories: ["Travel", "Photography"],
      verified: true
    },
    {
      id: 6,
      name: "Lisa Anderson",
      username: "@lisagaming",
      platform: "TikTok",
      profileImage: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150",
      followers: "2.1M",
      engagementRate: "8.2%",
      estimatedCost: "$6,700",
      categories: ["Gaming", "Entertainment"],
      verified: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-80 bg-white shadow-sm border-r border-gray-200 min-h-screen">
          <FilterSidebar />
        </div>

        {/* Mobile Filter Overlay */}
        {showFilters && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setShowFilters(false)}>
            <div className="bg-white w-80 h-full shadow-lg" onClick={e => e.stopPropagation()}>
              <FilterSidebar onClose={() => setShowFilters(false)} />
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Discover Influencers</h1>
            <p className="text-gray-600">Find the perfect creators for your brand</p>
          </div>

          {/* Search and Filter Bar */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search influencers by name, niche, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowFilters(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <SlidersHorizontal className="h-5 w-5" />
                  Filters
                </button>
                
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="engagement">Sort by Engagement</option>
                  <option value="cost">Sort by Cost</option>
                  <option value="followers">Sort by Followers</option>
                  <option value="growth">Sort by Growth</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">2,847</span> influencers
            </p>
          </div>

          {/* Influencer Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {influencers.map(influencer => (
              <InfluencerCard key={influencer.id} influencer={influencer} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Load More Influencers
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;