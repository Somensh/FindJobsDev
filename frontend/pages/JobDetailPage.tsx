import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  MapPin,
  Building,
  Clock,
  DollarSign,
  Users,
  Leaf,
  Globe,
  Calendar,
  ExternalLink,
  Heart,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import backend from "~backend/client";
import LoadingSpinner from "../components/LoadingSpinner";
import JobApplicationForm from "../components/JobApplicationForm";

const JobDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const { toast } = useToast();

  const {
    data: job,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["job", id],
    queryFn: async () => {
      if (!id) throw new Error("Job ID is required");
      try {
        return await backend.jobs.getJob({ id: parseInt(id) });
      } catch (err) {
        console.error("Failed to fetch job:", err);
        toast({
          title: "Error loading job",
          description: "Please try again later.",
          variant: "destructive",
        });
        throw err;
      }
    },
    enabled: !!id,
  });

  const formatSalary = (min?: number, max?: number, currency = "USD") => {
    if (!min && !max) return "Salary not specified";
    if (min && max)
      return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
    if (min) return `From $${min.toLocaleString()}`;
    return `Up to $${max!.toLocaleString()}`;
  };

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - new Date(date).getTime()) / (1000 * 60 * 60)
    );

    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} days ago`;
    const diffInWeeks = Math.floor(diffInDays / 7);
    return `${diffInWeeks} weeks ago`;
  };

  const handleSaveJob = () => {
    setIsSaved(!isSaved);
    toast({
      title: isSaved ? "Job removed from saved" : "Job saved",
      description: isSaved
        ? "You can find it in your saved jobs."
        : "Job removed from your saved list.",
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: job?.title,
          text: `Check out this green job opportunity at ${job?.company.name}`,
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled sharing
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied",
        description: "Job link copied to clipboard.",
      });
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !job) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Job not found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            The job you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/jobs">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Jobs
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Link to="/jobs">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jobs
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Job Header */}
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="flex-1">
                  <CardTitle className="text-2xl md:text-3xl text-gray-900 dark:text-white mb-2">
                    {job.title}
                  </CardTitle>
                  <div className="flex items-center text-lg text-gray-600 dark:text-gray-400 mb-4">
                    <Building className="h-5 w-5 mr-2" />
                    <span className="font-medium">{job.company.name}</span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {job.remote ? "Remote" : job.location || "Location TBD"}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {getTimeAgo(job.created_at)}
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      {formatSalary(
                        job.salary_min,
                        job.salary_max,
                        job.currency
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSaveJob}
                    className={isSaved ? "text-red-600 border-red-600" : ""}
                  >
                    <Heart
                      className={`h-4 w-4 mr-2 ${
                        isSaved ? "fill-current" : ""
                      }`}
                    />
                    {isSaved ? "Saved" : "Save"}
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleShare}>
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                <Badge variant="outline">{job.job_type}</Badge>
                {job.industry && (
                  <Badge variant="outline">{job.industry}</Badge>
                )}
                {job.experience_level && (
                  <Badge variant="outline">{job.experience_level}</Badge>
                )}
                {job.remote && (
                  <Badge
                    variant="outline"
                    className="text-green-600 border-green-600"
                  >
                    Remote
                  </Badge>
                )}
                {job.featured && (
                  <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                    Featured
                  </Badge>
                )}
              </div>
            </CardHeader>
          </Card>

          {/* Job Description */}
          <Card>
            <CardHeader>
              <CardTitle>Job Description</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose dark:prose-invert max-w-none">
                <p className="whitespace-pre-wrap">{job.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Requirements */}
          {job.requirements && (
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="whitespace-pre-wrap">{job.requirements}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Benefits */}
          {job.benefits && (
            <Card>
              <CardHeader>
                <CardTitle>Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="whitespace-pre-wrap">{job.benefits}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Sustainability Impact */}
          {job.sustainability_impact && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Leaf className="h-5 w-5 mr-2 text-green-600" />
                  Sustainability Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">
                  {job.sustainability_impact}
                </p>
                {job.carbon_footprint_reduction > 0 && (
                  <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center text-green-700 dark:text-green-300">
                      <Leaf className="h-4 w-4 mr-2" />
                      <span className="font-medium">
                        This role helps save approximately{" "}
                        {job.carbon_footprint_reduction}kg of CO₂ per year
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Apply Button */}
          <Card>
            <CardContent className="pt-6">
              <Button
                className="w-full bg-green-600 hover:bg-green-700 mb-4"
                size="lg"
                onClick={() => setShowApplicationForm(true)}
              >
                Apply Now
              </Button>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                By applying, you agree to our terms and privacy policy.
              </p>
            </CardContent>
          </Card>

          {/* Company Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building className="h-5 w-5 mr-2" />
                About {job.company.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {job.company.description && (
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {job.company.description}
                </p>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Sustainability Score
                  </span>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                    {job.company.sustainability_score}/100
                  </Badge>
                </div>

                {job.company.carbon_neutral && (
                  <div className="flex items-center text-sm text-green-600 dark:text-green-400">
                    <Leaf className="h-4 w-4 mr-2" />
                    Carbon Neutral Company
                  </div>
                )}

                {job.company.remote_friendly && (
                  <div className="flex items-center text-sm text-blue-600 dark:text-blue-400">
                    <Globe className="h-4 w-4 mr-2" />
                    Remote Friendly
                  </div>
                )}

                {job.company.website && (
                  <a
                    href={job.company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Visit Website
                  </a>
                )}
              </div>

              {/* Certifications */}
              {job.company.certifications.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                    Certifications
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {job.company.certifications.map((cert) => (
                      <Badge key={cert} variant="secondary" className="text-xs">
                        {cert}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Job Details */}
          <Card>
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Job Type
                </span>
                <span className="text-sm font-medium capitalize">
                  {job.job_type}
                </span>
              </div>

              {job.experience_level && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Experience
                  </span>
                  <span className="text-sm font-medium capitalize">
                    {job.experience_level}
                  </span>
                </div>
              )}

              {job.industry && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Industry
                  </span>
                  <span className="text-sm font-medium">{job.industry}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Posted
                </span>
                <span className="text-sm font-medium">
                  {getTimeAgo(job.created_at)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Application Form Modal */}
      {showApplicationForm && (
        <JobApplicationForm
          job={job}
          onClose={() => setShowApplicationForm(false)}
          onSuccess={() => {
            setShowApplicationForm(false);
            toast({
              title: "Application submitted",
              description: "Your application has been sent successfully!",
            });
          }}
        />
      )}
    </div>
  );
};

export default JobDetailPage;
