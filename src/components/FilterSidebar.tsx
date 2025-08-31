import React, { useState } from 'react';
import { X, MapPin, Users, Calendar, Tag } from 'lucide-react';

interface FilterSidebarProps {
  onClose?: () => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ onClose }) => {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['Instagram']);
  const [selectedGender, setSelectedGender] = useState('');
  const [ageRange, setAgeRange] = useState([18, 65]);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [followersRange, setFollowersRange] = useState([10000, 10000000]);

  const platforms = [
    { name: 'Instagram', color: 'bg-pink-500' },
    { name: 'TikTok', color: 'bg-black' },
    { name: 'YouTube', color: 'bg-red-500' },
    { name: 'Facebook', color: 'bg-blue-600' },
    { name: 'X (Twitter)', color: 'bg-gray-900' }
  ];

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  return (
    <div className="p-6 h-full overflow-y-auto">
      {/* Mobile Header */}
      {onClose && (
        <div className="flex justify-between items-center mb-6 lg:hidden">
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Desktop Header */}
      <div className="hidden lg:block mb-6">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
          <Tag className="h-5 w-5 mr-2" />
          Filters
        </h2>
      </div>

      <div className="space-y-6">
        {/* Platform Filter */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Platform</h3>
          <div className="space-y-2">
            {platforms.map(platform => (
              <label key={platform.name} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedPlatforms.includes(platform.name)}
                  onChange={() => togglePlatform(platform.name)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded ${platform.color} mr-3 flex items-center justify-center`}>
                  {selectedPlatforms.includes(platform.name) && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="text-sm text-gray-700">{platform.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Gender Filter */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Gender</h3>
          <div className="space-y-2">
            {['Any', 'Male', 'Female', 'Non-binary'].map(gender => (
              <label key={gender} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value={gender}
                  checked={selectedGender === gender}
                  onChange={(e) => setSelectedGender(e.target.value)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-3 text-sm text-gray-700">{gender}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Age Range */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            Age Range
          </h3>
          <div className="px-3">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>{ageRange[0]}</span>
              <span>{ageRange[1]}</span>
            </div>
            <div className="relative">
              <div className="h-2 bg-gray-200 rounded-full">
                <div 
                  className="h-2 bg-blue-600 rounded-full"
                  style={{ 
                    marginLeft: `${((ageRange[0] - 18) / (65 - 18)) * 100}%`,
                    width: `${((ageRange[1] - ageRange[0]) / (65 - 18)) * 100}%`
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Location Filter */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
            <MapPin className="h-4 w-4 mr-2" />
            Location
          </h3>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          >
            <option value="">All Locations</option>
            <option value="US">United States</option>
            <option value="CA">Canada</option>
            <option value="UK">United Kingdom</option>
            <option value="AU">Australia</option>
            <option value="DE">Germany</option>
            <option value="FR">France</option>
          </select>
        </div>

        {/* Followers Range */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
            <Users className="h-4 w-4 mr-2" />
            Followers
          </h3>
          <div className="space-y-2">
            {[
              { label: '10K - 100K', value: [10000, 100000] },
              { label: '100K - 500K', value: [100000, 500000] },
              { label: '500K - 1M', value: [500000, 1000000] },
              { label: '1M - 5M', value: [1000000, 5000000] },
              { label: '5M+', value: [5000000, 50000000] }
            ].map(range => (
              <label key={range.label} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="followers"
                  value={range.label}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-3 text-sm text-gray-700">{range.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Content Style Keywords */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Content Style</h3>
          <div className="flex flex-wrap gap-2">
            {['Educational', 'Entertaining', 'Inspirational', 'Authentic', 'Professional', 'Casual'].map(style => (
              <button
                key={style}
                className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors"
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        <div className="pt-4 border-t border-gray-200">
          <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm">
            Clear All Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;