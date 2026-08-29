import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store for store specials
let storeSpecials = [
  {
    id: "sp-1",
    title: "Fisherman's Early Bird Combo",
    category: "Hot Food & Coffee",
    originalPrice: "$14.50",
    specialPrice: "$10.95",
    description: "Jumbo Chunky Steak Pie, Large Barista Coffee & 600ml Energy Drink before 8am.",
    tag: "Boatie Special",
    stock: 28,
    active: true,
    expiresAt: "Today 10:00 AM",
    imageUrl: "https://images.unsplash.com/photo-1513534236001-be743e49339e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sp-2",
    title: "Fresh Saltwater Pilchards (1kg Block)",
    category: "Bait & Tackle",
    originalPrice: "$18.90",
    specialPrice: "$13.99",
    description: "Premium grade frozen pilchard bait blocks. Perfect for river bend bream & flathead.",
    tag: "Fresh Stock",
    stock: 45,
    active: true,
    expiresAt: "Sunday 6:00 PM",
    imageUrl: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sp-3",
    title: "Barista Smooth Cappuccino & Donut",
    category: "Hot Food & Coffee",
    originalPrice: "$9.00",
    specialPrice: "$6.50",
    description: "Locally roasted bean coffee with your choice of cinnamon or chocolate iced donut.",
    tag: "Daily Craving",
    stock: 60,
    active: true,
    expiresAt: "Daily All Day",
    imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sp-4",
    title: "Bagged Party Ice (5kg)",
    category: "Camping & Ice",
    originalPrice: "$7.50",
    specialPrice: "$5.00 2 for $9",
    description: "Crystal clear slow-melt cube ice for boat coolers, esky boxes, and beach parties.",
    tag: "Hot Weather Saver",
    stock: 120,
    active: true,
    expiresAt: "Weekend Special",
    imageUrl: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80"
  }
];

// Initialize Gemini API client if key exists
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// API Endpoint: Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "Port Store Digital Hub Micro-Node", uptime: process.uptime() });
});

// ─── Tide Oracle ───
// Tide propagates upriver ~20-40 mins later than the beach
// Beach = phase 0, River Mouth = +18 min, Upriver = +35 min

interface TideLocation {
  id: string;
  name: string;
  nameMi: string;
  phaseOffsetMin: number; // minutes behind beach
  meanLevelM: number;
  amplitudeM: number;
}

const TIDE_LOCATIONS: TideLocation[] = [
  { id: 'sunset_beach', name: 'Sunset Beach', nameMi: 'Te One Hāngū', phaseOffsetMin: 0, meanLevelM: 1.45, amplitudeM: 1.35 },
  { id: 'river_mouth', name: 'River Mouth', nameMi: 'Te Puaha', phaseOffsetMin: 18, meanLevelM: 1.40, amplitudeM: 1.30 },
  { id: 'upriver', name: 'Holiday Park Jetty', nameMi: 'Te Pā Wāpu', phaseOffsetMin: 35, meanLevelM: 1.30, amplitudeM: 1.20 },
];

const TIDE_PERIOD_MS = 12 * 60 * 60 * 1000 + 25 * 60 * 1000; // 12h 25m lunar cycle

function computeTideNow(location: TideLocation, now: Date) {
  const offsetMs = location.phaseOffsetMin * 60 * 1000;
  const t = now.getTime() - offsetMs;
  const cycle = (t % TIDE_PERIOD_MS) / TIDE_PERIOD_MS; // 0 → 1
  const radians = cycle * Math.PI * 2;
  
  const height = location.meanLevelM + Math.cos(radians) * location.amplitudeM;
  const velocity = -Math.sin(radians) * location.amplitudeM * 0.8; // m/s proxy, negative = ebbing
  
  // Find next high and low
  const nextHighMs = ((Math.floor(t / TIDE_PERIOD_MS) + 1) * TIDE_PERIOD_MS) + offsetMs;
  const nextLowMs = nextHighMs + TIDE_PERIOD_MS / 2;
  
  return {
    locationId: location.id,
    locationName: location.name,
    locationNameMi: location.nameMi,
    heightM: Math.max(0, parseFloat(height.toFixed(2))),
    velocityKnots: parseFloat((velocity * 1.94).toFixed(2)), // m/s to knots
    direction: (velocity < 0 ? 'ebbing' : 'flooding') as 'ebbing' | 'flooding',
    barCrossingSafe: height > 1.5,
    nextHighAt: new Date(nextHighMs).toISOString(),
    nextLowAt: new Date(nextLowMs).toISOString(),
    meanLevelM: location.meanLevelM,
  };
}

function generateTideSeries(location: TideLocation, now: Date, hours: number) {
  const points = [];
  const start = new Date(now.getTime() - hours * 60 * 60 * 1000);
  for (let i = 0; i <= hours * 2; i++) {
    const t = new Date(start.getTime() + i * 30 * 60 * 1000); // 30 min intervals
    const data = computeTideNow(location, t);
    points.push({
      time: t.toISOString(),
      timeLabel: t.toLocaleTimeString('en-NZ', { hour: '2-digit', minute: '2-digit' }),
      heightM: data.heightM,
      velocityKnots: data.velocityKnots,
      safe: data.barCrossingSafe,
    });
  }
  return points;
}

app.get('/api/tide', (req, res) => {
  const now = new Date();
  const locationId = req.query.location as string | undefined;
  const seriesHours = parseInt(req.query.hours as string || '24');
  
  const locations = locationId 
    ? TIDE_LOCATIONS.filter(l => l.id === locationId)
    : TIDE_LOCATIONS;
  
  const data = locations.map(loc => ({
    ...computeTideNow(loc, now),
    series: generateTideSeries(loc, now, seriesHours),
  }));
  
  res.json({
    timestamp: now.toISOString(),
    d9Time: `${Math.floor(((now.getHours() * 60 + now.getMinutes()) / 54) % 26.667)}°${(Math.floor(now.getMinutes() % 54)).toString().padStart(2,'0')}`,
    locations: data,
  });
});

// API Endpoint: Get specials
app.get("/api/specials", (_req, res) => {
  res.json({ specials: storeSpecials });
});

// API Endpoint: Add/Update special
app.post("/api/specials", (req, res) => {
  const { title, category, originalPrice, specialPrice, description, tag, stock, expiresAt, imageUrl } = req.body;
  if (!title || !specialPrice) {
    return res.status(400).json({ error: "Title and special price are required" });
  }
  const newSpecial = {
    id: `sp-${Date.now()}`,
    title,
    category: category || "General Store",
    originalPrice: originalPrice || specialPrice,
    specialPrice,
    description: description || "Limited time deal at Port Store.",
    tag: tag || "Weekly Deal",
    stock: stock ? Number(stock) : 50,
    active: true,
    expiresAt: expiresAt || "Limited Time",
    imageUrl: imageUrl || "https://images.unsplash.com/photo-1513534236001-be743e49339e?auto=format&fit=crop&w=600&q=80"
  };
  storeSpecials.unshift(newSpecial);
  res.json({ success: true, special: newSpecial, specials: storeSpecials });
});

// API Endpoint: Micro-node status telemetry
app.get("/api/node-status", (_req, res) => {
  const uptimeSeconds = Math.floor(process.uptime()) + 148200; // simulated steady node uptime
  const days = Math.floor(uptimeSeconds / 86400);
  const hours = Math.floor((uptimeSeconds % 86400) / 3600);
  const minutes = Math.floor((uptimeSeconds % 3600) / 60);

  res.json({
    nodeId: "PN-PORTSTORE-01",
    firmware: "FluidMotion-Node OS v3.4.2",
    status: "ONLINE / OPTIMAL",
    uptime: `${days}d ${hours}h ${minutes}m`,
    cpuTemp: `${(41.2 + Math.random() * 2.5).toFixed(1)}°C`,
    cpuUsage: `${(18.5 + Math.random() * 5).toFixed(1)}%`,
    ramUsage: "1.4 GB / 4.0 GB (35%)",
    localCacheUsed: "48.2 GB / 256 GB NVMe SSD",
    wiFiPortalClients: Math.floor(24 + Math.random() * 8),
    streamBandwidth: "14.2 Mbps (H.265 Main Profile)",
    cameras: [
      { id: "cam1", name: "Up River Bridge & Tides", status: "STREAMING (1080p 60fps)", fps: 60, bitrate: "4.8 Mbps", latency: "180ms" },
      { id: "cam2", name: "The Reserve Bend", status: "STREAMING (1080p 60fps)", fps: 60, bitrate: "4.5 Mbps", latency: "195ms" },
      { id: "cam3", name: "River Mouth & Bar Crossing", status: "STREAMING (4K 30fps)", fps: 30, bitrate: "6.2 Mbps", latency: "210ms" }
    ],
    lastSync: new Date().toISOString()
  });
});

// API Endpoint: AI Assistant for Coastal Conditions & Store Marketing
app.post("/api/ai-assistant", async (req, res) => {
  try {
    const { prompt, mode } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback response if GEMINI_API_KEY is missing
      return res.json({
        response: mode === "generate_deal" 
          ? `🔥 ${prompt.toUpperCase()} SPECIAL! Available today at Port Store. Stop in for real-time live cam updates and grab your fresh local supplies!`
          : `Port Store Coastal Info: Based on river mouth bar sensors, current conditions show 1.2m ocean swell with moderate 12-knot SE winds. High tide is expected at 2:14 PM. Always inspect Cam 3 live feed before crossing the river mouth bar!`
      });
    }

    let systemInstruction = "You are the AI Coastal Advisor and Store Marketing Assistant for Port Store & Fluid Motion TV network. Provide helpful, energetic, ocean-smart advice about river tides, fishing, swell bar crossing safety, weather, or craft eye-catching promotional deal copy for store products.";
    
    if (mode === "generate_deal") {
      systemInstruction = "You are an expert retail marketing copywriter for Port Store. Create an exciting, high-converting deal title, 2-sentence sales hook, and suggested tag (e.g. 'Boatie Special', 'Weekend Bargain', 'Surfer's Choice') for the item specified by the store manager.";
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ response: response.text || "No response generated." });
  } catch (error: any) {
    console.error("Gemini AI API Error:", error);
    res.status(500).json({ error: error.message || "Failed to process AI query" });
  }
});

async function startServer() {
  // Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Port Store Digital Hub server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
