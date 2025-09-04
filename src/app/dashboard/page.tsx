'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button, Card, LoadingSpinner } from '@/components/ui';
import { Header, Footer } from '@/components/layout';

// Mock user data - in real app this would come from authentication context
const mockUser = {
  name: 'John Doe',
  email: 'john@example.com',
  subscription: {
    plan: 'Free',
    videosRemaining: 3,
    videosTotal: 5,
    nextBillingDate: null,
    status: 'active'
  },
  recentVideos: [
    {
      id: '1',
      title: 'My First AI Video',
      status: 'completed' as VideoStatus,
      createdAt: '2024-01-15',
      thumbnail: '/api/placeholder/160/90'
    },
    {
      id: '2',
      title: 'Product Demo Video',
      status: 'processing' as VideoStatus,
      createdAt: '2024-01-14',
      thumbnail: '/api/placeholder/160/90'
    }
  ]
};

type VideoStatus = 'completed' | 'processing' | 'failed';

interface Video {
  id: string;
  title: string;
  status: VideoStatus;
  createdAt: string;
  thumbnail: string;
}

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [user] = useState(mockUser);

  const getStatusBadge = (status: VideoStatus) => {
    const statusConfig = {
      completed: { color: 'bg-green-100 text-green-800', text: 'Completed' },
      processing: { color: 'bg-yellow-100 text-yellow-800', text: 'Processing' },
      failed: { color: 'bg-red-100 text-red-800', text: 'Failed' }
    };

    const config = statusConfig[status];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.text}
      </span>
    );
  };

  const getProgressPercentage = () => {
    const used = user.subscription.videosTotal - user.subscription.videosRemaining;
    return (used / user.subscription.videosTotal) * 100;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header userEmail={user.email} />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name.split(' ')[0]}!
          </h1>
          <p className="text-gray-600">
            Ready to create your next amazing video?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Action Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Quick Actions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link href="/generate">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full h-24 flex flex-col items-center justify-center space-y-2"
                  >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span>Create New Video</span>
                  </Button>
                </Link>
                
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full h-24 flex flex-col items-center justify-center space-y-2"
                  onClick={() => {
                    // TODO: Implement template gallery
                    console.log('Browse templates');
                  }}
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <span>Browse Templates</span>
                </Button>
              </div>
            </Card>

            {/* Recent Videos */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Recent Videos
                </h2>
                <Link href="/videos" className="text-blue-600 hover:text-blue-500 text-sm font-medium">
                  View all
                </Link>
              </div>
              
              {user.recentVideos.length === 0 ? (
                <div className="text-center py-8">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-500 mb-4">No videos created yet</p>
                  <Link href="/generate">
                    <Button variant="primary">Create Your First Video</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {user.recentVideos.map((video) => (
                    <div key={video.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-20 h-12 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center">
                        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-9-4V8a2 2 0 012-2h8a2 2 0 012 2v2M7 16h10" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">
                          {video.title}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Created on {new Date(video.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(video.status)}
                        {video.status === 'processing' && (
                          <LoadingSpinner size="sm" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Subscription Status */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Subscription Status
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Current Plan</span>
                  <span className="text-sm font-medium text-gray-900">
                    {user.subscription.plan}
                  </span>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Videos Remaining</span>
                    <span className="text-sm font-medium text-gray-900">
                      {user.subscription.videosRemaining} of {user.subscription.videosTotal}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${getProgressPercentage()}%` }}
                    ></div>
                  </div>
                </div>
                
                {user.subscription.plan === 'Free' && (
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-3">
                      Upgrade to create unlimited videos and access premium features.
                    </p>
                    <Button variant="primary" size="sm" className="w-full">
                      Upgrade Plan
                    </Button>
                  </div>
                )}
              </div>
            </Card>

            {/* Usage Stats */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                This Month
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Videos Created</span>
                  <span className="text-2xl font-bold text-blue-600">2</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Views</span>
                  <span className="text-2xl font-bold text-green-600">1.2k</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Avg. Duration</span>
                  <span className="text-2xl font-bold text-purple-600">45s</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}