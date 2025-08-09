import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Leaf,
  Globe,
  Users,
  TrendingUp,
  Search,
  Briefcase,
  Heart,
  Calculator,
  Map,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CarbonCalculator from "../components/CarbonCalculator";
import InteractiveJobMap from "../components/InteractiveJobMap";

const HomePage: React.FC = () => {
  const [showCalculator, setShowCalculator] = useState(false);
  const [showJobMap, setShowJobMap] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/jobs?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate("/jobs");
    }
  };

  const features = [
    {
      icon: Globe,
      title: "Global Remote Opportunities",
      description:
        "Access sustainable jobs from companies worldwide, with a focus on remote work to reduce carbon footprint.",
    },
    {
      icon: Leaf,
      title: "Sustainability Scoring",
      description:
        "Every company is rated on their environmental impact, helping you make informed career decisions.",
    },
    {
      icon: Users,
      title: "Eco-Conscious Community",
      description:
        "Connect with like-minded professionals who prioritize environmental responsibility in their careers.",
    },
    {
      icon: TrendingUp,
      title: "Green Career Growth",
      description:
        "Track your impact and grow your career in the rapidly expanding green economy.",
    },
  ];

  const stats = [
    { label: "Green Jobs", value: "10,000+", icon: Briefcase },
    { label: "Eco Companies", value: "2,500+", icon: Leaf },
    { label: "Remote Positions", value: "75%", icon: Globe },
    { label: "CO₂ Saved", value: "50M kg", icon: Heart },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-green-900"></div>
        <div className="relative container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Find Your Dream Job in the{" "}
              <span className="text-green-600 dark:text-green-400">
                Green Economy
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Connect with environmentally conscious companies and discover
              sustainable career opportunities that make a positive impact on
              our planet.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search for green jobs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                    className="pl-10 h-12 text-lg"
                  />
                </div>
                <Button
                  size="lg"
                  onClick={handleSearch}
                  className="bg-green-600 hover:bg-green-700 h-12 px-8"
                >
                  Search Jobs
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Interactive Tools */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowCalculator(true)}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-green-200 hover:bg-green-50 dark:hover:bg-green-900/20"
              >
                <Calculator className="mr-2 h-5 w-5" />
                Carbon Calculator
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowJobMap(true)}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-blue-200 hover:bg-blue-50 dark:hover:bg-blue-900/20"
              >
                <Map className="mr-2 h-5 w-5" />
                Global Job Map
              </Button>
              <Link to="/sustainability">
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-purple-200 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                >
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Impact Dashboard
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg mb-2">
                    <stat.icon className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose FindJobs?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We're revolutionizing the job search experience with
              sustainability at the core.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 rounded-lg mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Green Jobs
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover exciting opportunities with companies leading the
              sustainability movement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Sample job cards */}
            {[
              {
                title: "Senior Renewable Energy Engineer",
                company: "SolarTech Solutions",
                location: "Remote",
                type: "Full-time",
                sustainability: 95,
                tags: ["B Corp", "Carbon Neutral"],
              },
              {
                title: "Sustainability Consultant",
                company: "Green Future Consulting",
                location: "San Francisco, CA",
                type: "Full-time",
                sustainability: 88,
                tags: ["LEED", "ISO 14001"],
              },
              {
                title: "Environmental Data Scientist",
                company: "EcoAnalytics",
                location: "Remote",
                type: "Contract",
                sustainability: 92,
                tags: ["Fair Trade", "Energy Star"],
              },
            ].map((job, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{job.title}</CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-400">
                        {job.company}
                      </CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {job.sustainability}/100
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <Globe className="h-4 w-4 mr-2" />
                      {job.location}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">{job.type}</Badge>
                      {job.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link to="/jobs">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                View All Jobs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-green-600 dark:bg-green-800">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who are building a more sustainable
            future through their careers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-green-600 hover:bg-gray-100"
            >
              Create Your Profile
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-600"
            >
              Post a Job
            </Button>
          </div>
        </div>
      </section>

      {/* Interactive Modals */}
      <CarbonCalculator
        isOpen={showCalculator}
        onClose={() => setShowCalculator(false)}
      />

      <InteractiveJobMap
        isOpen={showJobMap}
        onClose={() => setShowJobMap(false)}
      />
    </div>
  );
};

export default HomePage;
