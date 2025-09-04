'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';

interface HeaderProps {
  userEmail?: string;
  onLogout?: () => void;
  showAuthButtons?: boolean;
}

const Header: React.FC<HeaderProps> = ({ 
  userEmail, 
  onLogout, 
  showAuthButtons = false 
}) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-gray-900">StoryShort</span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center space-x-4">
            {userEmail ? (
              // Authenticated user
              <div className="flex items-center space-x-4">
                <Link 
                  href="/dashboard" 
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Dashboard
                </Link>
                <Link 
                  href="/generate" 
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Generate
                </Link>
                <span className="text-sm text-gray-600">{userEmail}</span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={onLogout}
                >
                  Logout
                </Button>
              </div>
            ) : showAuthButtons ? (
              // Guest user with auth buttons
              <div className="flex items-center space-x-3">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm">
                    Get Started Free
                  </Button>
                </Link>
              </div>
            ) : null}
          </nav>
        </div>
      </div>
    </header>
  );
};

Header.displayName = 'Header';

export { Header };
export type { HeaderProps };