import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import { 
  ArrowLeft, 
  CheckCircle, 
  MapPin, 
  Calendar,
  TrendingUp,
  Heart,
  MessageCircle,
  Share2,
  Star,
  ExternalLink,
  Users,
  Eye,
  ThumbsUp
} from 'lucide-react';

const InfluencerProfile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  // Placeholder influencer data
  const influencer = {
    id: 1,
    name: "Alex Rodriguez",
    username: "@alexfitness",
    platform: "Instagram",
    profileImage: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300",
    coverImage: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400",
    followers: "2.4M",
    following: "1,234",
    posts: "892",
    engagementRate: "4.2%",
    avgLikes: "98K",
    avgComments: "2.1K",
    estimatedCost: "$5,200",
    location: "Los Angeles, CA",
    joinedDate: "March 2019",
    categories: ["Fitness", "Lifestyle", "Wellness"],
    verified: true,
    bio: "Fitness enthusiast helping people transform their lives through healthy living. 💪 Personal trainer & nutrition coach. 🥗 Inspiring 2M+ people daily.",
    contactEmail: "alex@alexfitness.com",
    rating: 4.8,
    reviewCount: 127
  };

  const contentSamples = [
    {
      type: "image",
      thumbnail: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=300",
      likes: "125K",
      comments: "3.2K",
      engagement: "5.1%"
    },
    {
      type: "image", 
      thumbnail: "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=300",
      likes: "89K",
      comments: "1.8K",
      engagement: "3.8%"
    },
    {
      type: "image",
      thumbnail: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=300",
      likes: "156K",
      comments: "4.1K",
      engagement: "6.7%"
    },
    {
      type: "image",
      thumbnail: "https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=300",
      likes: "203K",
      comments: "5.6K",
      engagement: "8.2%"
    }
  ];

  const reviews = [
    {
      name: "Marketing Team at Nike",
      rating: 5,
      date: "2 weeks ago",
      comment: "Alex delivered exceptional content for our campaign. Professional, creative, and great engagement rates."
    },
    {
      name: "Brand Manager at Adidas",
      rating: 5,
      date: "1 month ago", 
      comment: "Highly recommend working with Alex. Clear communication and authentic content that resonated with our audience."
    },
    {
      name: "Social Media Manager at Under Armour",
      rating: 4,
      date: "2 months ago",
      comment: "Great collaboration! Alex understood our brand perfectly and delivered quality content on time."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link 
          to="/dashboard"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Link>

        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
          {/* Cover Image */}
          <div 
            className="h-48 bg-gradient-to-r from-blue-400 to-purple-500"
            style={{
              backgroundImage: `url(${influencer.coverImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          ></div>
          
          {/* Profile Info */}
          <div className="p-8">
            <div className="flex flex-col md:flex-row md:items-start md:space-x-6">
              <div className="relative -mt-16 mb-4 md:mb-0">
                <img
                  src={influencer.profileImage}
                  alt={influencer.name}
                  className="h-24 w-24 rounded-full object-cover ring-4 ring-white shadow-lg"
                />
                <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-pink-500 rounded-full border-2 border-white"></div>
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h1 className="text-2xl font-bold text-gray-900">{influencer.name}</h1>
                      {influencer.verified && (
                        <CheckCircle className="h-6 w-6 text-blue-500" />
                      )}
                    </div>
                    <p className="text-gray-600 mb-2">{influencer.username}</p>
                    <div className="flex items-center text-sm text-gray-500 space-x-4">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {influencer.location}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Joined {influencer.joinedDate}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 mt-4 md:mt-0">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                      Contact
                    </button>
                    <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                      Add to Compare
                    </button>
                  </div>
                </div>
                
                <p className="mt-4 text-gray-700 leading-relaxed">{influencer.bio}</p>
                
                <div className="flex flex-wrap gap-2 mt-4">
                  {influencer.categories.map(category => (
                    <span
                      key={category}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Key Metrics */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Key Metrics</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{influencer.followers}</div>
                  <div className="text-sm text-gray-500">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{influencer.engagementRate}</div>
                  <div className="text-sm text-gray-500">Engagement Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{influencer.avgLikes}</div>
                  <div className="text-sm text-gray-500">Avg. Likes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{influencer.estimatedCost}</div>
                  <div className="text-sm text-gray-500">Est. Cost/Post</div>
                </div>
              </div>

              {/* Growth Chart Placeholder */}
              <div className="mt-8">
                <h3 className="text-sm font-medium text-gray-900 mb-4 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Follower Growth (Last 6 Months)
                </h3>
                <div className="h-48 bg-gradient-to-t from-blue-50 to-transparent rounded-lg border border-gray-200 flex items-end justify-center">
                  <div className="text-gray-500 text-sm">📈 Growth Chart Visualization</div>
                </div>
              </div>
            </div>

            {/* Content Samples */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Recent Content</h2>
              
              <div className="grid grid-cols-2 gap-4">
                {contentSamples.map((content, index) => (
                  <div key={index} className="relative group cursor-pointer">
                    <img
                      src={content.thumbnail}
                      alt={`Content ${index + 1}`}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all rounded-lg flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-center">
                        <div className="flex items-center justify-center space-x-4 text-sm">
                          <span className="flex items-center">
                            <Heart className="h-4 w-4 mr-1" />
                            {content.likes}
                          </span>
                          <span className="flex items-center">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            {content.comments}
                          </span>
                        </div>
                        <div className="mt-1 text-xs">
                          Engagement: {content.engagement}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <button className="mt-4 w-full py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium">
                View All Content
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <div className="text-sm text-gray-900">{influencer.contactEmail}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Response Time</div>
                  <div className="text-sm text-green-600">Usually within 24 hours</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Platform</div>
                  <div className="flex items-center space-x-2">
                    <div className="h-4 w-4 bg-pink-500 rounded-full"></div>
                    <span className="text-sm text-gray-900">{influencer.platform}</span>
                    <ExternalLink className="h-3 w-3 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews & Rating */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Reviews & Rating</h3>
              
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${i < Math.floor(influencer.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold text-gray-900">{influencer.rating}</span>
                <span className="text-sm text-gray-500">({influencer.reviewCount} reviews)</span>
              </div>

              <div className="space-y-4">
                {reviews.slice(0, 2).map((review, index) => (
                  <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-sm text-gray-900">{review.name}</div>
                      <div className="flex">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700">{review.comment}</p>
                    <p className="text-xs text-gray-500 mt-1">{review.date}</p>
                  </div>
                ))}
              </div>
              
              <button className="mt-4 w-full py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium">
                View All Reviews
              </button>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg. Post Reach</span>
                  <span className="text-sm font-medium text-gray-900">1.2M</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Story Views</span>
                  <span className="text-sm font-medium text-gray-900">890K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Brand Collaborations</span>
                  <span className="text-sm font-medium text-gray-900">42</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Audience Quality</span>
                  <span className="text-sm font-medium text-green-600">Excellent</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfluencerProfile;