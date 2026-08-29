export interface CameraFeed {
  id: string;
  name: string;
  location: string;
  description: string;
  resolution: string;
  fps: number;
  imageSrc: string;
  status: 'LIVE' | 'TIMELAPSE' | 'OFFLINE';
  viewers: number;
  waterTemp: string;
  currentTide: string;
  tideState: 'Rising' | 'Falling' | 'High Slack' | 'Low Slack';
  wind: string;
  barCondition: 'Safe (Green)' | 'Moderate (Yellow)' | 'Hazardous (Red)';
  barSwell: string;
}

export interface StoreSpecial {
  id: string;
  title: string;
  category: string;
  originalPrice: string;
  specialPrice: string;
  description: string;
  tag: string;
  stock: number;
  active: boolean;
  expiresAt: string;
  imageUrl: string;
}

export interface NodeTelemetry {
  nodeId: string;
  firmware: string;
  status: string;
  uptime: string;
  cpuTemp: string;
  cpuUsage: string;
  ramUsage: string;
  localCacheUsed: string;
  wiFiPortalClients: number;
  streamBandwidth: string;
  cameras: Array<{
    id: string;
    name: string;
    status: string;
    fps: number;
    bitrate: string;
    latency: string;
  }>;
  lastSync: string;
}

export interface TVProgram {
  id: string;
  title: string;
  time: string;
  category: string;
  description: string;
  duration: string;
  thumbnail: string;
  isLive?: boolean;
}

export type ActiveTab = 'cams' | 'specials' | 'tv' | 'wifi' | 'node' | 'proposal';
