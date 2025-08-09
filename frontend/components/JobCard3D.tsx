import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Box, Plane } from "@react-three/drei";
import { Link } from "react-router-dom";
import { MapPin, Building, Leaf, DollarSign, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { JobWithCompany } from "~backend/jobs/types";

interface JobCard3DProps {
  job: JobWithCompany;
  index: number;
  is3DMode: boolean;
}

const Card3D: React.FC<{
  job: JobWithCompany;
  position: [number, number, number];
}> = ({ job, position }) => {
  const meshRef = useRef<any>();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      if (hovered) {
        meshRef.current.scale.setScalar(1.05);
      } else {
        meshRef.current.scale.setScalar(1);
      }
    }
  });

  return (
    <group
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Card Background */}
      <Box args={[3, 4, 0.1]} position={[0, 0, 0]}>
        <meshStandardMaterial color={hovered ? "#10b981" : "#ffffff"} />
      </Box>

      {/* Job Title */}
      <Text
        position={[0, 1.5, 0.06]}
        fontSize={0.2}
        color="#1f2937"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
      >
        {job.title}
      </Text>

      {/* Company Name */}
      <Text
        position={[0, 1.1, 0.06]}
        fontSize={0.15}
        color="#6b7280"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
      >
        {job.company.name}
      </Text>

      {/* Sustainability Score */}
      <Box args={[0.8, 0.3, 0.02]} position={[0, 0.5, 0.06]}>
        <meshStandardMaterial color="#10b981" />
      </Box>
      <Text
        position={[0, 0.5, 0.08]}
        fontSize={0.1}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {job.company.sustainability_score}/100
      </Text>

      {/* Location */}
      <Text
        position={[0, 0, 0.06]}
        fontSize={0.12}
        color="#6b7280"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
      >
        {job.remote ? "Remote" : job.location || "Location TBD"}
      </Text>

      {/* Job Type */}
      <Text
        position={[0, -0.4, 0.06]}
        fontSize={0.1}
        color="#059669"
        anchorX="center"
        anchorY="middle"
      >
        {job.job_type.toUpperCase()}
      </Text>
    </group>
  );
};

const JobCard3D: React.FC<JobCard3DProps> = ({ job, index, is3DMode }) => {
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

    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    const diffInWeeks = Math.floor(diffInDays / 7);
    return `${diffInWeeks}w ago`;
  };

  if (is3DMode) {
    const x = ((index % 3) - 1) * 4;
    const y = Math.floor(index / 3) * -5;

    return (
      <div className="h-96 w-full">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Card3D job={job} position={[x, y, 0]} />
        </Canvas>
        <div className="mt-4 text-center">
          <Link to={`/jobs/${job.id}`}>
            <Button className="bg-green-600 hover:bg-green-700">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Header */}
      <div className="p-6 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-green-600 transition-colors">
              {job.title}
            </h3>
            <div className="flex items-center mt-2 text-gray-600 dark:text-gray-400">
              <Building className="h-4 w-4 mr-2" />
              <span className="font-medium">{job.company.name}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge
              variant="secondary"
              className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
            >
              <Leaf className="h-3 w-3 mr-1" />
              {job.company.sustainability_score}/100
            </Badge>
            {job.featured && (
              <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                Featured
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-4">
          {job.description}
        </p>

        {/* Job Details */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <MapPin className="h-4 w-4 mr-2" />
            <span>
              {job.remote ? "Remote" : job.location || "Location TBD"}
            </span>
          </div>

          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <DollarSign className="h-4 w-4 mr-2" />
            <span>
              {formatSalary(job.salary_min, job.salary_max, job.currency)}
            </span>
          </div>

          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <Clock className="h-4 w-4 mr-2" />
            <span>{getTimeAgo(job.created_at)}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="outline">{job.job_type}</Badge>
          {job.industry && <Badge variant="outline">{job.industry}</Badge>}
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
        </div>

        {/* Certifications */}
        {job.company.certifications.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {job.company.certifications.slice(0, 3).map((cert) => (
              <Badge key={cert} variant="secondary" className="text-xs">
                {cert}
              </Badge>
            ))}
            {job.company.certifications.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{job.company.certifications.length - 3} more
              </Badge>
            )}
          </div>
        )}

        {/* Carbon Impact */}
        {job.carbon_footprint_reduction > 0 && (
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3 mb-4">
            <div className="flex items-center text-sm text-green-700 dark:text-green-300">
              <Leaf className="h-4 w-4 mr-2" />
              <span>Saves ~{job.carbon_footprint_reduction}kg CO₂/year</span>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 pb-6">
        <Link to={`/jobs/${job.id}`} className="block">
          <Button className="w-full bg-green-600 hover:bg-green-700 transition-colors">
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default JobCard3D;
