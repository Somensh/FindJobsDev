import React, { useState, useEffect } from 'react';
import { Calculator, Leaf, Car, Home, Plane, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';

interface CarbonCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

const CarbonCalculator: React.FC<CarbonCalculatorProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    commuteDays: 5,
    commuteDistance: 20,
    transportMode: 'car',
    homeEnergyUsage: 1000,
    flightsPerYear: 2,
    dietType: 'mixed',
  });

  const [results, setResults] = useState({
    dailyCommute: 0,
    annualCommute: 0,
    homeEnergy: 0,
    flights: 0,
    diet: 0,
    total: 0,
    remoteSavings: 0,
  });

  const transportEmissions = {
    car: 0.21, // kg CO2 per km
    bus: 0.089,
    train: 0.041,
    bike: 0,
    walk: 0,
  };

  const dietEmissions = {
    vegan: 1.5, // kg CO2 per day
    vegetarian: 2.5,
    mixed: 4.0,
    meat_heavy: 6.0,
  };

  useEffect(() => {
    calculateEmissions();
  }, [formData]);

  const calculateEmissions = () => {
    // Daily commute emissions (round trip)
    const dailyCommute = (formData.commuteDistance * 2 * transportEmissions[formData.transportMode as keyof typeof transportEmissions]);
    
    // Annual commute emissions
    const annualCommute = dailyCommute * formData.commuteDays * 52;
    
    // Home energy emissions (kWh to kg CO2)
    const homeEnergy = formData.homeEnergyUsage * 12 * 0.5; // 0.5 kg CO2 per kWh average
    
    // Flight emissions (average 500kg CO2 per flight)
    const flights = formData.flightsPerYear * 500;
    
    // Diet emissions
    const diet = dietEmissions[formData.dietType as keyof typeof dietEmissions] * 365;
    
    // Total annual emissions
    const total = annualCommute + homeEnergy + flights + diet;
    
    // Remote work savings (assuming 100% remote eliminates commute)
    const remoteSavings = annualCommute;

    setResults({
      dailyCommute,
      annualCommute,
      homeEnergy,
      flights,
      diet,
      total,
      remoteSavings,
    });
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Calculator className="h-6 w-6 mr-2 text-green-600" />
              <div>
                <CardTitle>Carbon Footprint Calculator</CardTitle>
                <CardDescription>
                  Calculate your annual carbon emissions and see how remote work can help
                </CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ×
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Your Information</h3>

              {/* Commute */}
              <div className="space-y-4">
                <h4 className="font-medium flex items-center">
                  <Car className="h-4 w-4 mr-2" />
                  Daily Commute
                </h4>
                
                <div>
                  <Label>Days per week in office: {formData.commuteDays}</Label>
                  <Slider
                    value={[formData.commuteDays]}
                    onValueChange={(value) => updateFormData('commuteDays', value[0])}
                    max={7}
                    min={0}
                    step={1}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="distance">One-way distance (km)</Label>
                  <Input
                    id="distance"
                    type="number"
                    value={formData.commuteDistance}
                    onChange={(e) => updateFormData('commuteDistance', parseInt(e.target.value) || 0)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>Primary transport mode</Label>
                  <Select value={formData.transportMode} onValueChange={(value) => updateFormData('transportMode', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="car">Car</SelectItem>
                      <SelectItem value="bus">Bus</SelectItem>
                      <SelectItem value="train">Train</SelectItem>
                      <SelectItem value="bike">Bicycle</SelectItem>
                      <SelectItem value="walk">Walking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Home Energy */}
              <div className="space-y-4">
                <h4 className="font-medium flex items-center">
                  <Home className="h-4 w-4 mr-2" />
                  Home Energy
                </h4>
                
                <div>
                  <Label htmlFor="energy">Monthly electricity usage (kWh)</Label>
                  <Input
                    id="energy"
                    type="number"
                    value={formData.homeEnergyUsage}
                    onChange={(e) => updateFormData('homeEnergyUsage', parseInt(e.target.value) || 0)}
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Travel */}
              <div className="space-y-4">
                <h4 className="font-medium flex items-center">
                  <Plane className="h-4 w-4 mr-2" />
                  Air Travel
                </h4>
                
                <div>
                  <Label htmlFor="flights">Flights per year</Label>
                  <Input
                    id="flights"
                    type="number"
                    value={formData.flightsPerYear}
                    onChange={(e) => updateFormData('flightsPerYear', parseInt(e.target.value) || 0)}
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Diet */}
              <div className="space-y-4">
                <h4 className="font-medium">Diet Type</h4>
                
                <Select value={formData.dietType} onValueChange={(value) => updateFormData('dietType', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vegan">Vegan</SelectItem>
                    <SelectItem value="vegetarian">Vegetarian</SelectItem>
                    <SelectItem value="mixed">Mixed Diet</SelectItem>
                    <SelectItem value="meat_heavy">Meat Heavy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Your Carbon Footprint</h3>

              <div className="space-y-4">
                {/* Total Emissions */}
                <Card className="bg-gray-50 dark:bg-gray-800">
                  <CardContent className="pt-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900 dark:text-white">
                        {results.total.toFixed(1)} kg
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        CO₂ per year
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg border">
                    <div className="flex items-center">
                      <Car className="h-4 w-4 mr-2 text-blue-600" />
                      <span className="text-sm">Commuting</span>
                    </div>
                    <Badge variant="outline">{results.annualCommute.toFixed(1)} kg</Badge>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg border">
                    <div className="flex items-center">
                      <Home className="h-4 w-4 mr-2 text-orange-600" />
                      <span className="text-sm">Home Energy</span>
                    </div>
                    <Badge variant="outline">{results.homeEnergy.toFixed(1)} kg</Badge>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg border">
                    <div className="flex items-center">
                      <Plane className="h-4 w-4 mr-2 text-purple-600" />
                      <span className="text-sm">Air Travel</span>
                    </div>
                    <Badge variant="outline">{results.flights.toFixed(1)} kg</Badge>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg border">
                    <div className="flex items-center">
                      <Leaf className="h-4 w-4 mr-2 text-green-600" />
                      <span className="text-sm">Diet</span>
                    </div>
                    <Badge variant="outline">{results.diet.toFixed(1)} kg</Badge>
                  </div>
                </div>

                {/* Remote Work Savings */}
                {results.remoteSavings > 0 && (
                  <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <TrendingDown className="h-5 w-5 mr-2 text-green-600" />
                          <div>
                            <div className="font-medium text-green-800 dark:text-green-200">
                              Remote Work Savings
                            </div>
                            <div className="text-sm text-green-600 dark:text-green-400">
                              Annual CO₂ reduction
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">
                            -{results.remoteSavings.toFixed(1)} kg
                          </div>
                          <div className="text-sm text-green-600">
                            ({((results.remoteSavings / results.total) * 100).toFixed(1)}% reduction)
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Tips */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">💡 Reduce Your Impact</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                      <li>• Work remotely to eliminate commute emissions</li>
                      <li>• Use public transport or bike when commuting</li>
                      <li>• Switch to renewable energy at home</li>
                      <li>• Reduce air travel or offset flights</li>
                      <li>• Consider plant-based meals</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CarbonCalculator;
