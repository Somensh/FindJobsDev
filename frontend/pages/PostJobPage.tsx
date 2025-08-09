import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Building, Briefcase, DollarSign, MapPin, Leaf, Save, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/components/ui/use-toast';
import backend from '~backend/client';

const PostJobPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // Company form data
  const [companyData, setCompanyData] = useState({
    name: '',
    description: '',
    website: '',
    logo_url: '',
    sustainability_score: 50,
    certifications: [] as string[],
    carbon_neutral: false,
    remote_friendly: false,
  });

  // Job form data
  const [jobData, setJobData] = useState({
    title: '',
    description: '',
    requirements: '',
    benefits: '',
    salary_min: '',
    salary_max: '',
    currency: 'USD',
    job_type: '',
    location: '',
    remote: false,
    industry: '',
    experience_level: '',
    sustainability_impact: '',
    carbon_footprint_reduction: '',
    featured: false,
  });

  const jobTypes = ['full-time', 'part-time', 'contract', 'freelance'];
  const experienceLevels = ['entry', 'mid', 'senior', 'executive'];
  const industries = [
    'Renewable Energy',
    'Green Technology',
    'Sustainable Agriculture',
    'Environmental Consulting',
    'Clean Transportation',
    'Waste Management',
    'Water Conservation',
    'Carbon Management',
    'Sustainable Finance',
    'Green Construction'
  ];
  const certifications = [
    'B Corp',
    'Fair Trade',
    'LEED',
    'ISO 14001',
    'Carbon Neutral',
    'Organic',
    'Energy Star',
    'Cradle to Cradle'
  ];

  const updateCompanyData = (field: string, value: any) => {
    setCompanyData(prev => ({ ...prev, [field]: value }));
  };

  const updateJobData = (field: string, value: any) => {
    setJobData(prev => ({ ...prev, [field]: value }));
  };

  const toggleCertification = (cert: string) => {
    const newCertifications = companyData.certifications.includes(cert)
      ? companyData.certifications.filter(c => c !== cert)
      : [...companyData.certifications, cert];
    updateCompanyData('certifications', newCertifications);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      // First create the company
      const companyResponse = await backend.jobs.createCompany({
        name: companyData.name,
        description: companyData.description || undefined,
        website: companyData.website || undefined,
        logo_url: companyData.logo_url || undefined,
        sustainability_score: companyData.sustainability_score,
        certifications: companyData.certifications,
        carbon_neutral: companyData.carbon_neutral,
        remote_friendly: companyData.remote_friendly,
      });

      // Then create the job
      await backend.jobs.createJob({
        company_id: companyResponse.company.id,
        title: jobData.title,
        description: jobData.description,
        requirements: jobData.requirements || undefined,
        benefits: jobData.benefits || undefined,
        salary_min: jobData.salary_min ? parseInt(jobData.salary_min) : undefined,
        salary_max: jobData.salary_max ? parseInt(jobData.salary_max) : undefined,
        currency: jobData.currency,
        job_type: jobData.job_type as any,
        location: jobData.location || undefined,
        remote: jobData.remote,
        industry: jobData.industry || undefined,
        experience_level: jobData.experience_level as any || undefined,
        sustainability_impact: jobData.sustainability_impact || undefined,
        carbon_footprint_reduction: jobData.carbon_footprint_reduction ? parseInt(jobData.carbon_footprint_reduction) : undefined,
        featured: jobData.featured,
      });

      toast({
        title: "Job posted successfully!",
        description: "Your job listing is now live and visible to candidates.",
      });

      navigate('/jobs');
    } catch (error: any) {
      console.error('Failed to post job:', error);
      toast({
        title: "Failed to post job",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isStepValid = (step: number) => {
    if (step === 1) {
      return companyData.name && companyData.description;
    }
    if (step === 2) {
      return jobData.title && jobData.description && jobData.job_type;
    }
    return true;
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Post a Green Job
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Connect with environmentally conscious professionals by posting your sustainable job opportunity.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= step 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}>
                {step}
              </div>
              <span className={`ml-2 text-sm ${
                currentStep >= step 
                  ? 'text-green-600 dark:text-green-400' 
                  : 'text-gray-500 dark:text-gray-400'
              }`}>
                {step === 1 ? 'Company Info' : step === 2 ? 'Job Details' : 'Review & Post'}
              </span>
              {step < 3 && (
                <div className={`w-16 h-0.5 mx-4 ${
                  currentStep > step ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-700'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Company Information */}
      {currentStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building className="h-5 w-5 mr-2" />
              Company Information
            </CardTitle>
            <CardDescription>
              Tell us about your company and its sustainability practices.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Basic Company Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="company-name">Company Name *</Label>
                <Input
                  id="company-name"
                  value={companyData.name}
                  onChange={(e) => updateCompanyData('name', e.target.value)}
                  placeholder="Your company name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="company-website">Website</Label>
                <Input
                  id="company-website"
                  type="url"
                  value={companyData.website}
                  onChange={(e) => updateCompanyData('website', e.target.value)}
                  placeholder="https://yourcompany.com"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="company-description">Company Description *</Label>
              <Textarea
                id="company-description"
                value={companyData.description}
                onChange={(e) => updateCompanyData('description', e.target.value)}
                placeholder="Describe your company's mission, values, and what makes it sustainable..."
                rows={4}
                required
              />
            </div>

            <div>
              <Label htmlFor="logo-url">Logo URL</Label>
              <Input
                id="logo-url"
                type="url"
                value={companyData.logo_url}
                onChange={(e) => updateCompanyData('logo_url', e.target.value)}
                placeholder="https://yourcompany.com/logo.png"
              />
            </div>

            {/* Sustainability Score */}
            <div>
              <Label>Sustainability Score: {companyData.sustainability_score}/100</Label>
              <Slider
                value={[companyData.sustainability_score]}
                onValueChange={(value) => updateCompanyData('sustainability_score', value[0])}
                max={100}
                step={5}
                className="mt-2"
              />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Rate your company's overall environmental impact and sustainability practices.
              </p>
            </div>

            {/* Company Attributes */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="carbon-neutral"
                  checked={companyData.carbon_neutral}
                  onCheckedChange={(checked) => updateCompanyData('carbon_neutral', checked)}
                />
                <Label htmlFor="carbon-neutral">Carbon Neutral Company</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remote-friendly"
                  checked={companyData.remote_friendly}
                  onCheckedChange={(checked) => updateCompanyData('remote_friendly', checked)}
                />
                <Label htmlFor="remote-friendly">Remote Friendly</Label>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <Label>Environmental Certifications</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                {certifications.map((cert) => (
                  <div key={cert} className="flex items-center space-x-2">
                    <Checkbox
                      id={`cert-${cert}`}
                      checked={companyData.certifications.includes(cert)}
                      onCheckedChange={() => toggleCertification(cert)}
                    />
                    <Label htmlFor={`cert-${cert}`} className="text-sm">
                      {cert}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Job Details */}
      {currentStep === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Briefcase className="h-5 w-5 mr-2" />
              Job Details
            </CardTitle>
            <CardDescription>
              Provide detailed information about the job position.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Basic Job Info */}
            <div>
              <Label htmlFor="job-title">Job Title *</Label>
              <Input
                id="job-title"
                value={jobData.title}
                onChange={(e) => updateJobData('title', e.target.value)}
                placeholder="e.g., Senior Renewable Energy Engineer"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="job-type">Job Type *</Label>
                <Select value={jobData.job_type} onValueChange={(value) => updateJobData('job_type', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select job type" />
                  </SelectTrigger>
                  <SelectContent>
                    {jobTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="experience-level">Experience Level</Label>
                <Select value={jobData.experience_level} onValueChange={(value) => updateJobData('experience_level', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceLevels.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="industry">Industry</Label>
                <Select value={jobData.industry} onValueChange={(value) => updateJobData('industry', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map((industry) => (
                      <SelectItem key={industry} value={industry}>
                        {industry}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={jobData.location}
                  onChange={(e) => updateJobData('location', e.target.value)}
                  placeholder="e.g., San Francisco, CA"
                />
              </div>
              <div className="flex items-center space-x-2 pt-6">
                <Checkbox
                  id="remote-work"
                  checked={jobData.remote}
                  onCheckedChange={(checked) => updateJobData('remote', checked)}
                />
                <Label htmlFor="remote-work">Remote work available</Label>
              </div>
            </div>

            {/* Salary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="salary-min">Minimum Salary</Label>
                <Input
                  id="salary-min"
                  type="number"
                  value={jobData.salary_min}
                  onChange={(e) => updateJobData('salary_min', e.target.value)}
                  placeholder="50000"
                />
              </div>
              <div>
                <Label htmlFor="salary-max">Maximum Salary</Label>
                <Input
                  id="salary-max"
                  type="number"
                  value={jobData.salary_max}
                  onChange={(e) => updateJobData('salary_max', e.target.value)}
                  placeholder="80000"
                />
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={jobData.currency} onValueChange={(value) => updateJobData('currency', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                    <SelectItem value="GBP">GBP</SelectItem>
                    <SelectItem value="CAD">CAD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Job Description */}
            <div>
              <Label htmlFor="job-description">Job Description *</Label>
              <Textarea
                id="job-description"
                value={jobData.description}
                onChange={(e) => updateJobData('description', e.target.value)}
                placeholder="Describe the role, responsibilities, and what makes this position impactful for sustainability..."
                rows={6}
                required
              />
            </div>

            {/* Requirements */}
            <div>
              <Label htmlFor="requirements">Requirements</Label>
              <Textarea
                id="requirements"
                value={jobData.requirements}
                onChange={(e) => updateJobData('requirements', e.target.value)}
                placeholder="List the required skills, experience, and qualifications..."
                rows={4}
              />
            </div>

            {/* Benefits */}
            <div>
              <Label htmlFor="benefits">Benefits</Label>
              <Textarea
                id="benefits"
                value={jobData.benefits}
                onChange={(e) => updateJobData('benefits', e.target.value)}
                placeholder="Describe the benefits, perks, and compensation package..."
                rows={4}
              />
            </div>

            {/* Sustainability Impact */}
            <div>
              <Label htmlFor="sustainability-impact">Sustainability Impact</Label>
              <Textarea
                id="sustainability-impact"
                value={jobData.sustainability_impact}
                onChange={(e) => updateJobData('sustainability_impact', e.target.value)}
                placeholder="Explain how this role contributes to environmental sustainability..."
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="carbon-reduction">Estimated Annual CO₂ Reduction (kg)</Label>
              <Input
                id="carbon-reduction"
                type="number"
                value={jobData.carbon_footprint_reduction}
                onChange={(e) => updateJobData('carbon_footprint_reduction', e.target.value)}
                placeholder="1000"
              />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Estimate the annual carbon footprint reduction this role enables.
              </p>
            </div>

            {/* Featured Job */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="featured"
                checked={jobData.featured}
                onCheckedChange={(checked) => updateJobData('featured', checked)}
              />
              <Label htmlFor="featured">Featured Job (appears at the top of listings)</Label>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Review & Post */}
      {currentStep === 3 && (
        <div className="space-y-6">
          {/* Company Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Company Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{companyData.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                      {companyData.description}
                    </p>
                  </div>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                    <Leaf className="h-3 w-3 mr-1" />
                    {companyData.sustainability_score}/100
                  </Badge>
                </div>
                
                {companyData.certifications.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {companyData.certifications.map((cert) => (
                      <Badge key={cert} variant="secondary" className="text-xs">
                        {cert}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Job Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Job Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">{jobData.title}</h3>
                    <div className="flex items-center mt-2 text-gray-600 dark:text-gray-400">
                      <Building className="h-4 w-4 mr-2" />
                      <span>{companyData.name}</span>
                    </div>
                  </div>
                  {jobData.featured && (
                    <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                      Featured
                    </Badge>
                  )}
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                  {jobData.location && (
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {jobData.remote ? 'Remote' : jobData.location}
                    </div>
                  )}
                  {(jobData.salary_min || jobData.salary_max) && (
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      {jobData.salary_min && jobData.salary_max 
                        ? `$${parseInt(jobData.salary_min).toLocaleString()} - $${parseInt(jobData.salary_max).toLocaleString()}`
                        : jobData.salary_min 
                        ? `From $${parseInt(jobData.salary_min).toLocaleString()}`
                        : `Up to $${parseInt(jobData.salary_max).toLocaleString()}`
                      }
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{jobData.job_type}</Badge>
                  {jobData.industry && <Badge variant="outline">{jobData.industry}</Badge>}
                  {jobData.experience_level && <Badge variant="outline">{jobData.experience_level}</Badge>}
                  {jobData.remote && <Badge variant="outline" className="text-green-600 border-green-600">Remote</Badge>}
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {jobData.description.substring(0, 200)}...
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
          disabled={currentStep === 1}
        >
          Previous
        </Button>

        <div className="flex space-x-4">
          {currentStep < 3 ? (
            <Button
              onClick={() => setCurrentStep(prev => prev + 1)}
              disabled={!isStepValid(currentStep)}
              className="bg-green-600 hover:bg-green-700"
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-green-600 hover:bg-green-700"
            >
              {isSubmitting ? (
                <>
                  <Save className="h-4 w-4 mr-2 animate-spin" />
                  Posting...
                </>
              ) : (
                <>
                  <Briefcase className="h-4 w-4 mr-2" />
                  Post Job
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostJobPage;
