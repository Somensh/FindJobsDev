import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text, Sphere, Box } from '@react-three/drei';
import { MapPin, Zap, Building, Users, Briefcase } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import * as THREE from 'three';

interface JobLocation {
  id: number;
  city: string;
  country: string;
  jobCount: number;
  sustainabilityScore: number;
  position: [number, number, number];
  companies: string[];
}

interface InteractiveJobMapProps {
  isOpen: boolean;
  onClose: () => void;
}

const JobMarker: React.FC<{ 
  location: JobLocation; 
  onClick: (location: JobLocation) => void;
  isSelected: boolean;
}> = ({ location, onClick, isSelected }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      if (hovered || isSelected) {
        meshRef.current.scale.setScalar(1.2);
      } else {
        meshRef.current.scale.setScalar(1);
      }
    }
  });

  const getColor = () => {
    if (location.sustainabilityScore >= 90) return '#10b981'; // green-500
    if (location.sustainabilityScore >= 80) return '#f59e0b'; // amber-500
    return '#ef4444'; // red-500
  };

  return (
    <group
      position={location.position}
      onClick={() => onClick(location)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Sphere ref={meshRef} args={[0.3]} scale={Math.log(location.jobCount + 1) * 0.3}>
        <meshStandardMaterial color={getColor()} />
      </Sphere>
      
      {(hovered || isSelected) && (
        <>
          <Text
            position={[0, 0.8, 0]}
            fontSize={0.2}
            color="#1f2937"
            anchorX="center"
            anchorY="middle"
          >
            {location.city}
          </Text>
          <Text
            position={[0, 0.5, 0]}
            fontSize={0.15}
            color="#6b7280"
            anchorX="center"
            anchorY="middle"
          >
            {location.jobCount} jobs
          </Text>
        </>
      )}
    </group>
  );
};

const Globe: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <Sphere ref={meshRef} args={[5]} position={[0, 0, 0]}>
      <meshStandardMaterial 
        color="#1e40af" 
        transparent 
        opacity={0.1} 
        wireframe 
      />
    </Sphere>
  );
};

const CameraController: React.FC = () => {
  const { camera } = useThree();
  
  useEffect(() => {
    camera.position.set(0, 0, 12);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  return null;
};

const InteractiveJobMap: React.FC<InteractiveJobMapProps> = ({ isOpen, onClose }) => {
  const [selectedLocation, setSelectedLocation] = useState<JobLocation | null>(null);

  // Sample job locations data
  const jobLocations: JobLocation[] = [
    {
      id: 1,
      city: "San Francisco",
      country: "USA",
      jobCount: 245,
      sustainabilityScore: 92,
      position: [-2, 1, 3],
      companies: ["SolarTech Solutions", "Green Future Consulting", "CleanTech Innovations"]
    },
    {
      id: 2,
      city: "Copenhagen",
      country: "Denmark",
      jobCount: 156,
      sustainabilityScore: 95,
      position: [1, 2, 4],
      companies: ["WindPower Dynamics", "Sustainable Energy Corp", "Green Building Solutions"]
    },
    {
      id: 3,
      city: "Singapore",
      country: "Singapore",
      jobCount: 189,
      sustainabilityScore: 88,
      position: [3, -1, 2],
      companies: ["EcoAnalytics", "Ocean Conservation Group", "Circular Economy Hub"]
    },
    {
      id: 4,
      city: "Berlin",
      country: "Germany",
      jobCount: 203,
      sustainabilityScore: 91,
      position: [0.5, 1.5, 4.5],
      companies: ["Renewable Tech GmbH", "Green Mobility Solutions", "Sustainable Agriculture Co"]
    },
    {
      id: 5,
      city: "Toronto",
      country: "Canada",
      jobCount: 134,
      sustainabilityScore: 89,
      position: [-1.5, 2, 3.5],
      companies: ["Clean Energy Canada", "Environmental Solutions Inc", "Green Building Corp"]
    },
    {
      id: 6,
      city: "Sydney",
      country: "Australia",
      jobCount: 167,
      sustainabilityScore: 87,
      position: [2.5, -2.5, 2],
      companies: ["Solar Australia", "Marine Conservation Group", "Sustainable Mining Co"]
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <MapPin className="h-6 w-6 mr-2 text-green-600" />
              <div>
                <CardTitle>Global Green Jobs Map</CardTitle>
                <CardDescription>
                  Explore sustainable job opportunities around the world
                </CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ×
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
            {/* 3D Globe */}
            <div className="lg:col-span-2 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900 rounded-lg overflow-hidden">
              <Canvas camera={{ position: [0, 0, 12], fov: 50 }}>
                <CameraController />
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} intensity={0.8} />
                <directionalLight position={[-10, -10, -5]} intensity={0.3} />
                
                <Globe />
                
                {jobLocations.map((location) => (
                  <JobMarker
                    key={location.id}
                    location={location}
                    onClick={setSelectedLocation}
                    isSelected={selectedLocation?.id === location.id}
                  />
                ))}
              </Canvas>
              
              <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-gray-800/90 rounded-lg p-3">
                <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">Legend</div>
                <div className="flex items-center space-x-4 text-xs">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-1"></div>
                    <span>90+ Score</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-amber-500 rounded-full mr-1"></div>
                    <span>80-89 Score</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-1"></div>
                    <span>&lt;80 Score</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Location Details */}
            <div className="space-y-4 overflow-y-auto">
              <h3 className="text-lg font-semibold">Job Locations</h3>
              
              {selectedLocation ? (
                <Card className="border-green-200 dark:border-green-800">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{selectedLocation.city}, {selectedLocation.country}</span>
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        {selectedLocation.sustainabilityScore}/100
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center">
                        <Briefcase className="h-4 w-4 mr-2 text-blue-600" />
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Jobs Available</div>
                          <div className="font-semibold">{selectedLocation.jobCount}</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Zap className="h-4 w-4 mr-2 text-green-600" />
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Avg. Score</div>
                          <div className="font-semibold">{selectedLocation.sustainabilityScore}</div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Top Companies</div>
                      <div className="space-y-1">
                        {selectedLocation.companies.map((company, index) => (
                          <div key={index} className="flex items-center text-sm">
                            <Building className="h-3 w-3 mr-2 text-gray-400" />
                            {company}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      View Jobs in {selectedLocation.city}
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                  <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Click on a location marker to see details</p>
                </div>
              )}

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Global Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Locations</span>
                    <span className="font-semibold">{jobLocations.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Jobs</span>
                    <span className="font-semibold">
                      {jobLocations.reduce((sum, loc) => sum + loc.jobCount, 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Avg. Sustainability</span>
                    <span className="font-semibold">
                      {Math.round(jobLocations.reduce((sum, loc) => sum + loc.sustainabilityScore, 0) / jobLocations.length)}/100
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InteractiveJobMap;
