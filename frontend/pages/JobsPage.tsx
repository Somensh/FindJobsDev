import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { Grid3X3, List, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import backend from '~backend/client';
import JobCard3D from '../components/JobCard3D';
import JobFilters from '../components/JobFilters';
import LoadingSpinner from '../components/LoadingSpinner';

const JobsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [is3DMode, setIs3DMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const { toast } = useToast();

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    jobType: [],
    remote: null as boolean | null,
    industry: [],
    experienceLevel: [],
    minSustainabilityScore: 0,
    certifications: [],
    location: '',
  });

  const itemsPerPage = 12;

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['jobs', filters, currentPage],
    queryFn: async () => {
      try {
        const params = new URLSearchParams();
        
        params.set('limit', itemsPerPage.toString());
        params.set('offset', ((currentPage - 1) * itemsPerPage).toString());
        
        if (filters.search) params.set('search', filters.search);
        if (filters.remote !== null) params.set('remote', filters.remote.toString());
        if (filters.location) params.set('location', filters.location);
        if (filters.minSustainabilityScore > 0) {
          params.set('min_sustainability_score', filters.minSustainabilityScore.toString());
        }
        
        // Handle array filters
        if (filters.jobType.length > 0) {
          filters.jobType.forEach(type => params.append('job_type', type));
        }
        if (filters.industry.length > 0) {
          filters.industry.forEach(industry => params.append('industry', industry));
        }
        if (filters.experienceLevel.length > 0) {
          filters.experienceLevel.forEach(level => params.append('experience_level', level));
        }
        if (filters.certifications.length > 0) {
          filters.certifications.forEach(cert => params.append('certifications', cert));
        }

        return await backend.jobs.listJobs(Object.fromEntries(params));
      } catch (err) {
        console.error('Failed to fetch jobs:', err);
        toast({
          title: "Error loading jobs",
          description: "Please try again later.",
          variant: "destructive",
        });
        throw err;
      }
    },
  });

  useEffect(() => {
    const searchQuery = searchParams.get('search');
    if (searchQuery && searchQuery !== filters.search) {
      setFilters(prev => ({ ...prev, search: searchQuery }));
    }
  }, [searchParams]);

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    
    // Update URL with search parameter
    if (newFilters.search) {
      setSearchParams({ search: newFilters.search });
    } else {
      setSearchParams({});
    }
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      jobType: [],
      remote: null,
      industry: [],
      experienceLevel: [],
      minSustainabilityScore: 0,
      certifications: [],
      location: '',
    });
    setCurrentPage(1);
    setSearchParams({});
  };

  const totalPages = data ? Math.ceil(data.total / itemsPerPage) : 0;

  if (isLoading && currentPage === 1) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Something went wrong
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            We couldn't load the jobs. Please try again.
          </p>
          <Button onClick={() => refetch()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-1/4">
          <div className="sticky top-24">
            <JobFilters
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onClearFilters={clearFilters}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:w-3/4">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Green Jobs
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {data ? `${data.total} sustainable job opportunities` : 'Loading...'}
              </p>
            </div>
            
            {/* View Toggle */}
            <div className="flex items-center space-x-2 mt-4 sm:mt-0">
              <Button
                variant={is3DMode ? "outline" : "default"}
                size="sm"
                onClick={() => setIs3DMode(false)}
              >
                <List className="h-4 w-4 mr-2" />
                List
              </Button>
              <Button
                variant={is3DMode ? "default" : "outline"}
                size="sm"
                onClick={() => setIs3DMode(true)}
              >
                <Grid3X3 className="h-4 w-4 mr-2" />
                3D
              </Button>
            </div>
          </div>

          {/* Jobs Grid */}
          {data?.jobs && data.jobs.length > 0 ? (
            <>
              <div className={`grid gap-6 ${
                is3DMode 
                  ? 'grid-cols-1' 
                  : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
              }`}>
                {data.jobs.map((job, index) => (
                  <JobCard3D
                    key={job.id}
                    job={job}
                    index={index}
                    is3DMode={is3DMode}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center space-x-4 mt-12">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1 || isLoading}
                  >
                    Previous
                  </Button>
                  
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Page {currentPage} of {totalPages}
                  </span>
                  
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages || isLoading}
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : null}
                    Next
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No jobs found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Try adjusting your filters to see more results.
              </p>
              <Button onClick={clearFilters} variant="outline">
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobsPage;
