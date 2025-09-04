'use client';

import { useState } from 'react';
import { Button, Input, Card, LoadingSpinner } from '@/components/ui';
import { Header, Footer } from '@/components/layout';

type GenerationStep = 'input' | 'processing' | 'completed' | 'error';

interface VideoGenerationData {
  prompt: string;
  style: string;
  duration: number;
  aspectRatio: string;
}

interface GenerationProgress {
  step: string;
  progress: number;
  message: string;
}

const STYLE_OPTIONS = [
  { value: 'realistic', label: 'Realistic', description: 'Photorealistic style with natural lighting' },
  { value: 'animated', label: 'Animated', description: 'Cartoon-style animation' },
  { value: 'cinematic', label: 'Cinematic', description: 'Movie-like dramatic style' },
  { value: 'artistic', label: 'Artistic', description: 'Creative and stylized visuals' }
];

const DURATION_OPTIONS = [
  { value: 15, label: '15 seconds' },
  { value: 30, label: '30 seconds' },
  { value: 60, label: '1 minute' }
];

const ASPECT_RATIO_OPTIONS = [
  { value: '16:9', label: '16:9 (Landscape)' },
  { value: '9:16', label: '9:16 (Portrait)' },
  { value: '1:1', label: '1:1 (Square)' }
];

export default function GeneratePage() {
  const [currentStep, setCurrentStep] = useState<GenerationStep>('input');
  const [formData, setFormData] = useState<VideoGenerationData>({
    prompt: '',
    style: 'realistic',
    duration: 30,
    aspectRatio: '16:9'
  });
  const [progress, setProgress] = useState<GenerationProgress>({
    step: '',
    progress: 0,
    message: ''
  });
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string>('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.prompt.trim()) {
      newErrors.prompt = 'Please describe what you want to create';
    } else if (formData.prompt.trim().length < 10) {
      newErrors.prompt = 'Please provide a more detailed description (at least 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: name === 'duration' ? parseInt(value) : value 
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const simulateVideoGeneration = async () => {
    const steps = [
      { step: 'Analyzing prompt', progress: 20, message: 'Understanding your creative vision...' },
      { step: 'Generating scenes', progress: 40, message: 'Creating visual elements...' },
      { step: 'Adding motion', progress: 60, message: 'Bringing scenes to life...' },
      { step: 'Rendering video', progress: 80, message: 'Finalizing your video...' },
      { step: 'Complete', progress: 100, message: 'Your video is ready!' }
    ];

    for (const stepData of steps) {
      setProgress(stepData);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    // Simulate generated video URL
    setGeneratedVideoUrl('/api/placeholder/video.mp4');
    setCurrentStep('completed');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setCurrentStep('processing');
    setProgress({ step: 'Starting', progress: 0, message: 'Preparing to generate your video...' });

    try {
      await simulateVideoGeneration();
    } catch (error) {
      setCurrentStep('error');
      setProgress({ step: 'Error', progress: 0, message: 'Failed to generate video. Please try again.' });
    }
  };

  const handleStartOver = () => {
    setCurrentStep('input');
    setFormData({
      prompt: '',
      style: 'realistic',
      duration: 30,
      aspectRatio: '16:9'
    });
    setProgress({ step: '', progress: 0, message: '' });
    setGeneratedVideoUrl('');
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header userEmail="user@example.com" />
      
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create AI Video
          </h1>
          <p className="text-gray-600">
            Describe your vision and let AI bring it to life
          </p>
        </div>

        {currentStep === 'input' && (
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Prompt Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Video Description *
                </label>
                <textarea
                  name="prompt"
                  value={formData.prompt}
                  onChange={handleInputChange}
                  placeholder="Describe what you want to create... (e.g., 'A serene sunset over a mountain lake with gentle waves')"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows={4}
                  required
                />
                {errors.prompt && (
                  <p className="mt-1 text-sm text-red-600">{errors.prompt}</p>
                )}
              </div>

              {/* Style Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Video Style
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {STYLE_OPTIONS.map((style) => (
                    <label key={style.value} className="relative">
                      <input
                        type="radio"
                        name="style"
                        value={style.value}
                        checked={formData.style === style.value}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.style === style.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <h3 className="font-medium text-gray-900">{style.label}</h3>
                        <p className="text-sm text-gray-600 mt-1">{style.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Duration and Aspect Ratio */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration
                  </label>
                  <select
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    {DURATION_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Aspect Ratio
                  </label>
                  <select
                    name="aspectRatio"
                    value={formData.aspectRatio}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    {ASPECT_RATIO_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button type="submit" variant="primary" size="lg">
                  Generate Video
                </Button>
              </div>
            </form>
          </Card>
        )}

        {currentStep === 'processing' && (
          <Card className="p-8 text-center">
            <LoadingSpinner size="lg" className="mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              {progress.step}
            </h2>
            <p className="text-gray-600 mb-6">{progress.message}</p>
            
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div 
                className="bg-blue-600 h-3 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress.progress}%` }}
              ></div>
            </div>
            
            <p className="text-sm text-gray-500">
              This usually takes 2-5 minutes. Please don't close this page.
            </p>
          </Card>
        )}

        {currentStep === 'completed' && (
          <Card className="p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                Your Video is Ready!
              </h2>
              <p className="text-gray-600">
                Your AI-generated video has been created successfully.
              </p>
            </div>

            {/* Video Preview */}
            <div className="bg-gray-900 rounded-lg p-8 mb-6">
              <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
                <div className="text-center text-white">
                  <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  <p className="text-gray-300">Video Preview</p>
                  <p className="text-sm text-gray-400 mt-1">
                    {formData.duration}s • {formData.aspectRatio} • {formData.style}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                Download Video
              </Button>
              <Button variant="outline" size="lg">
                Share Video
              </Button>
              <Button variant="ghost" size="lg" onClick={handleStartOver}>
                Create Another
              </Button>
            </div>
          </Card>
        )}

        {currentStep === 'error' && (
          <Card className="p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Generation Failed
            </h2>
            <p className="text-gray-600 mb-6">
              {progress.message}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" onClick={handleStartOver}>
                Try Again
              </Button>
              <Button variant="outline" size="lg">
                Contact Support
              </Button>
            </div>
          </Card>
        )}
      </main>
      
      <Footer />
    </div>
  );
}