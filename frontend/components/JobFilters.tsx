import React from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import VoiceSearch from './VoiceSearch';

interface JobFiltersProps {
  filters: {
    search: string;
    jobType: string[];
    remote: boolean | null;
    industry: string[];
    experienceLevel: string[];
    minSustainabilityScore: number;
    certifications: string[];
    location: string;
  };
  onFiltersChange: (filters: any) => void;
  onClearFilters: () => void;
}

const JobFilters: React.FC<JobFiltersProps> = ({ filters, onFiltersChange, onClearFilters }) => {
  const jobTypes = ['full-time', 'part-time', 'contract', 'freelance'];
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
  const experienceLevels = ['entry', 'mid', 'senior', 'executive'];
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

  const updateFilter = (key: string, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleArrayFilter = (key: string, value: string) => {
    const currentArray = filters[key as keyof typeof filters] as string[];
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value];
    updateFilter(key, newArray);
  };

  const hasActiveFilters = () => {
    return (
      filters.search ||
      filters.jobType.length > 0 ||
      filters.remote !== null ||
      filters.industry.length > 0 ||
      filters.experienceLevel.length > 0 ||
      filters.minSustainabilityScore > 0 ||
      filters.certifications.length > 0 ||
      filters.location
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          <Filter className="h-5 w-5 mr-2" />
          Filters
        </h3>
        {hasActiveFilters() && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="space-y-2">
        <Label htmlFor="search">Search</Label>
        <div className="relative flex items-center space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              id="search"
              type="text"
              placeholder="Job title, company, or keywords..."
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              className="pl-10"
            />
          </div>
          <VoiceSearch onResult={(query) => updateFilter('search', query)} />
        </div>
      </div>

      {/* Location */}
      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          type="text"
          placeholder="City, state, or country..."
          value={filters.location}
          onChange={(e) => updateFilter('location', e.target.value)}
        />
      </div>

      {/* Remote Work */}
      <div className="space-y-2">
        <Label>Work Type</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="remote-only"
              checked={filters.remote === true}
              onCheckedChange={(checked) => updateFilter('remote', checked ? true : null)}
            />
            <Label htmlFor="remote-only" className="text-sm">Remote only</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="on-site-only"
              checked={filters.remote === false}
              onCheckedChange={(checked) => updateFilter('remote', checked ? false : null)}
            />
            <Label htmlFor="on-site-only" className="text-sm">On-site only</Label>
          </div>
        </div>
      </div>

      {/* Job Type */}
      <div className="space-y-2">
        <Label>Job Type</Label>
        <div className="grid grid-cols-2 gap-2">
          {jobTypes.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`job-type-${type}`}
                checked={filters.jobType.includes(type)}
                onCheckedChange={() => toggleArrayFilter('jobType', type)}
              />
              <Label htmlFor={`job-type-${type}`} className="text-sm capitalize">
                {type}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Experience Level */}
      <div className="space-y-2">
        <Label>Experience Level</Label>
        <div className="grid grid-cols-2 gap-2">
          {experienceLevels.map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox
                id={`experience-${level}`}
                checked={filters.experienceLevel.includes(level)}
                onCheckedChange={() => toggleArrayFilter('experienceLevel', level)}
              />
              <Label htmlFor={`experience-${level}`} className="text-sm capitalize">
                {level}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Industry */}
      <div className="space-y-2">
        <Label>Industry</Label>
        <div className="max-h-40 overflow-y-auto space-y-2">
          {industries.map((industry) => (
            <div key={industry} className="flex items-center space-x-2">
              <Checkbox
                id={`industry-${industry}`}
                checked={filters.industry.includes(industry)}
                onCheckedChange={() => toggleArrayFilter('industry', industry)}
              />
              <Label htmlFor={`industry-${industry}`} className="text-sm">
                {industry}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Sustainability Score */}
      <div className="space-y-2">
        <Label>Minimum Sustainability Score: {filters.minSustainabilityScore}</Label>
        <Slider
          value={[filters.minSustainabilityScore]}
          onValueChange={(value) => updateFilter('minSustainabilityScore', value[0])}
          max={100}
          step={5}
          className="w-full"
        />
      </div>

      {/* Certifications */}
      <div className="space-y-2">
        <Label>Certifications</Label>
        <div className="max-h-32 overflow-y-auto space-y-2">
          {certifications.map((cert) => (
            <div key={cert} className="flex items-center space-x-2">
              <Checkbox
                id={`cert-${cert}`}
                checked={filters.certifications.includes(cert)}
                onCheckedChange={() => toggleArrayFilter('certifications', cert)}
              />
              <Label htmlFor={`cert-${cert}`} className="text-sm">
                {cert}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobFilters;
