import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import { 
  FileText, 
  Download, 
  Shield, 
  CheckCircle, 
  Award, 
  Lock,
  CreditCard,
  UserCheck,
  Star,
  AlertTriangle
} from 'lucide-react';

const ContractTrust = () => {
  const [activeTab, setActiveTab] = useState('contracts');

  const contractTemplates = [
    {
      id: 1,
      name: "Standard Influencer Agreement",
      description: "Basic contract template for influencer partnerships",
      type: "General",
      downloads: 1247,
      rating: 4.8,
      fileSize: "156 KB"
    },
    {
      id: 2,
      name: "Product Collaboration Contract",
      description: "Specialized template for product review campaigns",
      type: "Product",
      downloads: 892,
      rating: 4.9,
      fileSize: "198 KB"
    },
    {
      id: 3,
      name: "Event Partnership Agreement",
      description: "Contract template for event coverage and promotion",
      type: "Event",
      downloads: 634,
      rating: 4.7,
      fileSize: "174 KB"
    },
    {
      id: 4,
      name: "Long-term Brand Ambassador",
      description: "Comprehensive agreement for ongoing partnerships",
      type: "Ambassador",
      downloads: 445,
      rating: 4.9,
      fileSize: "223 KB"
    }
  ];

  const verificationLevels = [
    {
      level: "Basic",
      icon: <UserCheck className="h-8 w-8 text-gray-600" />,
      color: "gray",
      description: "Email and phone verification",
      features: [
        "Email verification",
        "Phone number confirmation",
        "Basic profile review",
        "Platform account verification"
      ],
      price: "Free"
    },
    {
      level: "Verified",
      icon: <CheckCircle className="h-8 w-8 text-blue-600" />,
      color: "blue",
      description: "Enhanced verification with ID check",
      features: [
        "All Basic features",
        "Government ID verification",
        "Background check",
        "Social media audit",
        "Performance history review"
      ],
      price: "$49/year"
    },
    {
      level: "Premium",
      icon: <Award className="h-8 w-8 text-purple-600" />,
      color: "purple",
      description: "Comprehensive verification and insurance",
      features: [
        "All Verified features",
        "Professional references",
        "Content authenticity guarantee",
        "Performance insurance",
        "Priority support"
      ],
      price: "$199/year"
    }
  ];

  const escrowFeatures = [
    {
      icon: <Lock className="h-6 w-6 text-green-600" />,
      title: "Secure Payment Holding",
      description: "Funds are held securely until campaign milestones are met"
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-blue-600" />,
      title: "Milestone-Based Release",
      description: "Payments released automatically when deliverables are approved"
    },
    {
      icon: <Shield className="h-6 w-6 text-purple-600" />,
      title: "Dispute Protection",
      description: "Built-in mediation system for resolving conflicts"
    },
    {
      icon: <CreditCard className="h-6 w-6 text-orange-600" />,
      title: "Multiple Payment Methods",
      description: "Support for credit cards, bank transfers, and digital wallets"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Contracts & Trust</h1>
          <p className="text-gray-600">Secure contracts, verification, and payment protection</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8">
          {[
            { key: 'contracts', label: 'Contract Templates', icon: <FileText className="h-4 w-4" /> },
            { key: 'verification', label: 'Verification System', icon: <Award className="h-4 w-4" /> },
            { key: 'escrow', label: 'Secure Payments', icon: <Shield className="h-4 w-4" /> }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Contract Templates Tab */}
        {activeTab === 'contracts' && (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-6 w-6 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">Legal Disclaimer</h3>
                  <p className="text-blue-800 text-sm">
                    These templates are provided for reference only. Please consult with a legal professional 
                    to ensure contracts meet your specific needs and comply with local laws.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {contractTemplates.map(template => (
                <div key={template.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{template.name}</h3>
                      <p className="text-gray-600 text-sm mb-3">{template.description}</p>
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span className="bg-gray-100 px-2 py-1 rounded-full">{template.type}</span>
                        <span>{template.downloads} downloads</span>
                        <span>{template.fileSize}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-1 ml-4">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600">{template.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center justify-center space-x-2">
                      <Download className="h-4 w-4" />
                      <span>Download</span>
                    </button>
                    <button className="border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                      Preview
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Verification System Tab */}
        {activeTab === 'verification' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Verification Badge System</h2>
              <p className="text-gray-600 mb-8">
                Our multi-tier verification system helps you identify trustworthy influencers and ensures 
                quality partnerships. Each level provides increasing confidence and protection.
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                {verificationLevels.map((level, index) => (
                  <div 
                    key={level.level}
                    className={`border-2 rounded-xl p-6 ${
                      level.color === 'purple' ? 'border-purple-200 bg-purple-50' :
                      level.color === 'blue' ? 'border-blue-200 bg-blue-50' :
                      'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="text-center mb-6">
                      <div className="flex justify-center mb-3">
                        {level.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{level.level}</h3>
                      <p className="text-sm text-gray-600 mt-1">{level.description}</p>
                      <div className="mt-3">
                        <span className={`text-lg font-bold ${
                          level.color === 'purple' ? 'text-purple-600' :
                          level.color === 'blue' ? 'text-blue-600' :
                          'text-gray-600'
                        }`}>
                          {level.price}
                        </span>
                      </div>
                    </div>
                    
                    <ul className="space-y-2">
                      {level.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm">
                          <CheckCircle className={`h-4 w-4 mr-2 ${
                            level.color === 'purple' ? 'text-purple-600' :
                            level.color === 'blue' ? 'text-blue-600' :
                            'text-gray-600'
                          }`} />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <button className={`w-full mt-6 py-2 px-4 rounded-lg font-medium transition-colors ${
                      level.color === 'purple' ? 'bg-purple-600 text-white hover:bg-purple-700' :
                      level.color === 'blue' ? 'bg-blue-600 text-white hover:bg-blue-700' :
                      'bg-gray-600 text-white hover:bg-gray-700'
                    }`}>
                      {level.price === 'Free' ? 'Get Started' : 'Upgrade'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Secure Payments Tab */}
        {activeTab === 'escrow' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Escrow Payment System</h2>
              <p className="text-gray-600 mb-8">
                Our secure escrow system protects both brands and influencers by holding payments until 
                campaign deliverables are completed and approved. This ensures trust and accountability 
                for all parties involved.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                {escrowFeatures.map((feature, index) => (
                  <div key={index} className="flex space-x-4">
                    <div className="flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* How It Works */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">How Secure Payments Work</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    1
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Campaign Agreement</h4>
                    <p className="text-sm text-gray-600">Brand and influencer agree on campaign terms and deliverables</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    2
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Payment Deposit</h4>
                    <p className="text-sm text-gray-600">Brand deposits payment into secure escrow account</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    3
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Content Creation</h4>
                    <p className="text-sm text-gray-600">Influencer creates and submits content according to agreement</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 h-8 w-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    4
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Automatic Release</h4>
                    <p className="text-sm text-gray-600">Payment released to influencer upon content approval or campaign completion</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Protection Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-600">99.8%</div>
                <div className="text-sm text-green-700">Payment Success Rate</div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-600">$12M+</div>
                <div className="text-sm text-blue-700">Secured in Escrow</div>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 text-center">
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <UserCheck className="h-6 w-6 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600">15K+</div>
                <div className="text-sm text-purple-700">Verified Influencers</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContractTrust;