import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Leaf, Globe, Users, TrendingUp, Award, Zap, Recycle, Heart, Calculator } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import backend from '~backend/client';
import LoadingSpinner from '../components/LoadingSpinner';
import CarbonCalculator from '../components/CarbonCalculator';

const SustainabilityPage: React.FC = () => {
  const [showCalculator, setShowCalculator] = useState(false);
  const { toast } = useToast();

  const { data: stats, isLoading, error } = useQuery({
    queryKey: ['sustainability-stats'],
    queryFn: async () => {
      try {
        return await backend.jobs.getSustainabilityStats();
      } catch (err) {
        console.error('Failed to fetch sustainability stats:', err);
        toast({
          title: "Error loading statistics",
          description: "Please try again later.",
          variant: "destructive",
        });
        throw err;
      }
    },
  });

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !stats) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Unable to load sustainability data
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Please try again later.
          </p>
        </div>
      </div>
    );
  }

  const impactMetrics = [
    {
      icon: Globe,
      title: "Total Green Jobs",
      value: stats.total_jobs.toLocaleString(),
      description: "Sustainable career opportunities",
      color: "text-green-600"
    },
    {
      icon: Zap,
      title: "Remote Positions",
      value: stats.remote_jobs.toLocaleString(),
      description: "Reducing commute emissions",
      color: "text-blue-600"
    },
    {
      icon: Award,
      title: "Certified Companies",
      value: stats.carbon_neutral_companies.toLocaleString(),
      description: "Carbon neutral organizations",
      color: "text-purple-600"
    },
    {
      icon: Heart,
      title: "CO₂ Reduction",
      value: `${(stats.total_carbon_reduction / 1000).toFixed(1)}M kg`,
      description: "Annual carbon savings",
      color: "text-red-600"
    }
  ];

  const remotePercentage = stats.total_jobs > 0 ? Math.round((stats.remote_jobs / stats.total_jobs) * 100) : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Our Sustainability Impact
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-6">
          Discover how FindJobs is driving positive environmental change through sustainable employment 
          and green career opportunities.
        </p>
        
        {/* Interactive Tools */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={() => setShowCalculator(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            <Calculator className="mr-2 h-4 w-4" />
            Calculate Your Carbon Footprint
          </Button>
          <Button variant="outline">
            <TrendingUp className="mr-2 h-4 w-4" />
            View Impact Report
          </Button>
        </div>
      </div>

      {/* Impact Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {impactMetrics.map((metric, index) => (
          <Card key={index} className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mx-auto mb-4`}>
                <metric.icon className={`h-8 w-8 ${metric.color}`} />
              </div>
              <CardTitle className="text-2xl font-bold">{metric.value}</CardTitle>
              <CardDescription>{metric.title}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">{metric.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Remote Work Impact */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Globe className="h-5 w-5 mr-2 text-blue-600" />
              Remote Work Impact
            </CardTitle>
            <CardDescription>
              How remote work is reducing our environmental footprint
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Remote Jobs</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">{remotePercentage}%</span>
              </div>
              <Progress value={remotePercentage} className="h-2" />
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Remote Positions</span>
                <span className="text-sm font-medium">{stats.remote_jobs.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Estimated Daily Commute Saved</span>
                <span className="text-sm font-medium">{(stats.remote_jobs * 2).toLocaleString()} trips</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Annual CO₂ Reduction</span>
                <span className="text-sm font-medium text-green-600">
                  {(stats.remote_jobs * 2.3).toFixed(1)}M kg
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company Sustainability */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="h-5 w-5 mr-2 text-purple-600" />
              Company Sustainability
            </CardTitle>
            <CardDescription>
              Environmental commitment across our platform
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Average Sustainability Score</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {stats.avg_sustainability_score.toFixed(1)}/100
                </span>
              </div>
              <Progress value={stats.avg_sustainability_score} className="h-2" />
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Carbon Neutral Companies</span>
                <span className="text-sm font-medium">{stats.carbon_neutral_companies}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Certified Organizations</span>
                <span className="text-sm font-medium">{stats.top_certifications.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Green Job Growth</span>
                <span className="text-sm font-medium text-green-600">+15% YoY</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Certifications */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Leaf className="h-5 w-5 mr-2 text-green-600" />
            Top Environmental Certifications
          </CardTitle>
          <CardDescription>
            Most common sustainability certifications among our partner companies
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.top_certifications.map((cert, index) => (
              <div key={cert.certification} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-600 dark:text-green-400 text-sm font-bold">
                      {index + 1}
                    </span>
                  </div>
                  <span className="font-medium">{cert.certification}</span>
                </div>
                <Badge variant="secondary">{cert.count} companies</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Our Commitment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Recycle className="h-5 w-5 mr-2 text-green-600" />
            Our Environmental Commitment
          </CardTitle>
          <CardDescription>
            How FindJobs platform itself contributes to sustainability
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-semibold mb-2">Green Hosting</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Our platform runs on 100% renewable energy through carbon-neutral cloud infrastructure.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold mb-2">Optimized Performance</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Lightweight code and efficient algorithms minimize energy consumption and carbon footprint.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-semibold mb-2">Community Impact</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Every job placement contributes to building a more sustainable economy and future.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Carbon Calculator Modal */}
      <CarbonCalculator 
        isOpen={showCalculator} 
        onClose={() => setShowCalculator(false)} 
      />
    </div>
  );
};

export default SustainabilityPage;
