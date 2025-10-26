
import React, { useState, useEffect } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { LocationCoords } from './types';
import { getCurrentLocation } from './utils/geolocation';
import { MapPinIcon, AlertTriangleIcon } from './components/icons';

const App: React.FC = () => {
  const [location, setLocation] = useState<LocationCoords | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const coords = await getCurrentLocation();
        setLocation(coords);
        setLocationError(null);
      } catch (error) {
        if (error instanceof Error) {
          setLocationError(error.message);
        } else {
          setLocationError('An unknown error occurred while fetching location.');
        }
      }
    };

    fetchLocation();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col">
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-cyan-400">🚌 AI Transit Planner</h1>
          <div className="text-sm">
            {location && (
              <div className="flex items-center gap-2 text-green-400">
                <MapPinIcon className="h-4 w-4" />
                <span>Location Acquired</span>
              </div>
            )}
            {locationError && (
              <div className="flex items-center gap-2 text-yellow-400">
                <AlertTriangleIcon className="h-4 w-4" />
                <span>{locationError}</span>
              </div>
            )}
            {!location && !locationError && (
              <div className="flex items-center gap-2 text-gray-400 animate-pulse">
                <MapPinIcon className="h-4 w-4" />
                <span>Getting location...</span>
              </div>
            )}
          </div>
        </div>
      </header>
      
      <main className="flex-grow container mx-auto p-4 flex flex-col">
        <ChatInterface userLocation={location} />
      </main>
    </div>
  );
};

export default App;
