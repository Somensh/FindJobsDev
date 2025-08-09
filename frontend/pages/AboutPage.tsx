import React from "react";
import {
  Leaf,
  Target,
  Users,
  Globe,
  Heart,
  Lightbulb,
  Award,
  TrendingUp,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Leaf,
      title: "Environmental Responsibility",
      description:
        "We believe every career choice can contribute to a more sustainable future.",
    },
    {
      icon: Users,
      title: "Community First",
      description:
        "Building a supportive community of environmentally conscious professionals.",
    },
    {
      icon: Target,
      title: "Purpose-Driven",
      description:
        "Connecting talent with meaningful work that makes a positive impact.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description:
        "Promoting remote work and sustainable practices across borders.",
    },
  ];

  const features = [
    {
      icon: Lightbulb,
      title: "3D Interactive Experience",
      description:
        "Revolutionary 3D job cards powered by WebGL for an immersive browsing experience.",
    },
    {
      icon: Award,
      title: "Sustainability Scoring",
      description:
        "Comprehensive rating system for companies based on their environmental impact.",
    },
    {
      icon: Heart,
      title: "Carbon Impact Tracking",
      description:
        "Real-time calculation of environmental benefits from remote work opportunities.",
    },
    {
      icon: TrendingUp,
      title: "AI-Powered Matching",
      description:
        "Smart job recommendations based on skills, preferences, and sustainability goals.",
    },
  ];

  const stats = [
    {
      label: "Companies",
      value: "2,500+",
      description: "Eco-conscious employers",
    },
    {
      label: "Job Seekers",
      value: "50,000+",
      description: "Sustainability-minded professionals",
    },
    { label: "Countries", value: "75+", description: "Global reach" },
    {
      label: "CO₂ Saved",
      value: "50M kg",
      description: "Annual carbon reduction",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          About FindJobs
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
          We're revolutionizing the job search experience by connecting
          environmentally conscious professionals with sustainable career
          opportunities, creating a better future for our planet.
        </p>
        <div className="flex justify-center">
          <div className="p-4 bg-green-100 dark:bg-green-900 rounded-full">
            <Leaf className="h-12 w-12 text-green-600 dark:text-green-400" />
          </div>
        </div>
      </div>

      {/* Mission Statement */}
      <Card className="mb-16">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Our Mission</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-gray-600 dark:text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
            To accelerate the transition to a sustainable economy by making it
            easier for talented professionals to find meaningful work with
            environmentally responsible companies. We believe that when people
            can align their careers with their values, they create positive
            change that extends far beyond their workplace.
          </p>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {stat.description}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Our Values */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center">
                  <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg mr-4">
                    <value.icon className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  {value.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Platform Features */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
          Platform Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg mr-4">
                    <feature.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </div>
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

      {/* Sustainability Commitment */}
      <Card className="mb-16 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-green-800 dark:text-green-200">
            Our Sustainability Commitment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-semibold mb-2 text-green-800 dark:text-green-200">
                Carbon Neutral Platform
              </h3>
              <p className="text-sm text-green-700 dark:text-green-300">
                Our entire platform runs on renewable energy and maintains a
                net-zero carbon footprint.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-semibold mb-2 text-green-800 dark:text-green-200">
                Remote-First Approach
              </h3>
              <p className="text-sm text-green-700 dark:text-green-300">
                We prioritize remote opportunities to reduce commuting and
                promote work-life balance.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-semibold mb-2 text-green-800 dark:text-green-200">
                Community Impact
              </h3>
              <p className="text-sm text-green-700 dark:text-green-300">
                Every placement contributes to building a more sustainable and
                equitable future.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <Card className="text-center">
        <CardContent className="pt-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Join our community of environmentally conscious professionals and
            companies working together to create a more sustainable future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Badge
              variant="outline"
              className="text-green-600 border-green-600 px-4 py-2"
            >
              🌱 Sustainable Careers
            </Badge>
            <Badge
              variant="outline"
              className="text-blue-600 border-blue-600 px-4 py-2"
            >
              🌍 Global Impact
            </Badge>
            <Badge
              variant="outline"
              className="text-purple-600 border-purple-600 px-4 py-2"
            >
              💚 Purpose-Driven Work
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AboutPage;
