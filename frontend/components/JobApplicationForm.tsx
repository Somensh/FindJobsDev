import React, { useState } from "react";
import { X, Upload, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import backend from "~backend/client";
import type { JobWithCompany } from "~backend/jobs/types";

interface JobApplicationFormProps {
  job: JobWithCompany;
  onClose: () => void;
  onSuccess: () => void;
}

const JobApplicationForm: React.FC<JobApplicationFormProps> = ({
  job,
  onClose,
  onSuccess,
}) => {
  const [formData, setFormData] = useState({
    applicant_name: "",
    applicant_email: "",
    cover_letter: "",
    resume_url: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowedTypes.includes(file.type)) {
        toast({
          title: "Invalid file type",
          description: "Please upload a PDF or Word document.",
          variant: "destructive",
        });
        return;
      }

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload a file smaller than 5MB.",
          variant: "destructive",
        });
        return;
      }

      setResumeFile(file);
      // In a real app, you would upload the file to a storage service here
      // For now, we'll just set a placeholder URL
      setFormData((prev) => ({
        ...prev,
        resume_url: `resume_${Date.now()}_${file.name}`,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.applicant_name || !formData.applicant_email) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await backend.jobs.applyJob({
        job_id: job.id,
        applicant_name: formData.applicant_name,
        applicant_email: formData.applicant_email,
        cover_letter: formData.cover_letter || undefined,
        resume_url: formData.resume_url || undefined,
      });

      onSuccess();
    } catch (error: any) {
      console.error("Failed to submit application:", error);
      toast({
        title: "Application failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Apply for {job.title}</CardTitle>
              <CardDescription>at {job.company.name}</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Personal Information</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.applicant_name}
                    onChange={(e) =>
                      handleInputChange("applicant_name", e.target.value)
                    }
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.applicant_email}
                    onChange={(e) =>
                      handleInputChange("applicant_email", e.target.value)
                    }
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Resume Upload */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Resume</h3>

              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6">
                <div className="text-center">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Upload your resume (PDF or Word document)
                  </div>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                    id="resume-upload"
                  />
                  <Label htmlFor="resume-upload" className="cursor-pointer">
                    <Button type="button" variant="outline" size="sm">
                      Choose File
                    </Button>
                  </Label>
                  {resumeFile && (
                    <div className="mt-2 flex items-center justify-center text-sm text-green-600 dark:text-green-400">
                      <FileText className="h-4 w-4 mr-1" />
                      {resumeFile.name}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Cover Letter */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Cover Letter</h3>
              <div>
                <Label htmlFor="cover-letter">
                  Tell us why you're interested in this role
                </Label>
                <Textarea
                  id="cover-letter"
                  value={formData.cover_letter}
                  onChange={(e) =>
                    handleInputChange("cover_letter", e.target.value)
                  }
                  placeholder="Share your motivation, relevant experience, and what excites you about this opportunity..."
                  rows={6}
                  className="mt-1"
                />
              </div>
            </div>

            {/* Sustainability Note */}
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                      {job.company.sustainability_score}
                    </span>
                  </div>
                </div>
                <div className="ml-3">
                  <h4 className="text-sm font-medium text-green-800 dark:text-green-200">
                    Sustainability Score: {job.company.sustainability_score}/100
                  </h4>
                  <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                    This company is committed to environmental responsibility
                    and sustainable practices.
                  </p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 pt-4">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default JobApplicationForm;
