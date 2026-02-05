import { useState, useEffect } from 'react';

interface Location {
  city: string;
  area: string;
  loading: boolean;
  error: string | null;
}

export const useGeolocation = () => {
  const [location, setLocation] = useState<Location>({
    city: 'Loading...',
    area: '',
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation({
        city: 'Location unavailable',
        area: '',
        loading: false,
        error: 'Geolocation not supported',
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        try {
          // Use OpenStreetMap Nominatim for reverse geocoding (free, no API key needed)
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          
          const data = await response.json();
          
          // Extract city/area from the response
          const city = data.address.city || 
                      data.address.town || 
                      data.address.village || 
                      data.address.county || 
                      'Unknown Location';
          
          const area = data.address.suburb || 
                      data.address.neighbourhood || 
                      data.address.road || 
                      '';
          
          setLocation({
            city,
            area,
            loading: false,
            error: null,
          });
        } catch (error) {
          console.error('Error getting location name:', error);
          setLocation({
            city: `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`,
            area: '',
            loading: false,
            error: 'Could not get location name',
          });
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        setLocation({
          city: 'Location denied',
          area: '',
          loading: false,
          error: error.message,
        });
      }
    );
  }, []);

  return location;
};