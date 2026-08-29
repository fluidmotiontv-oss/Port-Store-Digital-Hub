import { useState, useEffect } from 'react';

export interface TidePoint {
  time: string;
  timeLabel: string;
  heightM: number;
  velocityKnots: number;
  safe: boolean;
}

export interface TideLocationData {
  locationId: string;
  locationName: string;
  locationNameMi: string;
  heightM: number;
  velocityKnots: number;
  direction: 'ebbing' | 'flooding';
  barCrossingSafe: boolean;
  nextHighAt: string;
  nextLowAt: string;
  meanLevelM: number;
  series: TidePoint[];
}

export const useTideData = (locationId?: string, pollMs = 60000) => {
  const [data, setData] = useState<TideLocationData | null>(null);
  const [allLocations, setAllLocations] = useState<TideLocationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTide = async () => {
    try {
      const url = locationId ? `/api/tide?location=${locationId}&hours=24` : '/api/tide?hours=24';
      const res = await fetch(url);
      const json = await res.json();
      if (json.locations && json.locations.length > 0) {
        setAllLocations(json.locations);
        setData(json.locations[0]);
      }
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTide();
    const iv = setInterval(fetchTide, pollMs);
    return () => clearInterval(iv);
  }, [locationId, pollMs]);

  return { data, allLocations, loading, error, refetch: fetchTide };
};
