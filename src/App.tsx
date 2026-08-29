import React, { useState, useEffect } from 'react';
import { ActiveTab, CameraFeed, StoreSpecial, TVProgram } from './types';
import { INITIAL_CAMERAS, INITIAL_SPECIALS, TV_SCHEDULE } from './data/initialData';
import { Header } from './components/Header';
import { LiveCameraNetwork } from './components/LiveCameraNetwork';
import { SpecialsPortal } from './components/SpecialsPortal';
import { FluidMotionTV } from './components/FluidMotionTV';
import { WiFiPortal } from './components/WiFiPortal';
import { MicroNodeDashboard } from './components/MicroNodeDashboard';
import { ProposalDeck } from './components/ProposalDeck';
import { AICoastalAdvisor } from './components/AICoastalAdvisor';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('cams');
  const [cameras, setCameras] = useState<CameraFeed[]>(INITIAL_CAMERAS);
  const [specials, setSpecials] = useState<StoreSpecial[]>(INITIAL_SPECIALS);
  const [selectedSpecialModal, setSelectedSpecialModal] = useState<StoreSpecial | null>(null);
  const [aiAdvisorOpen, setAiAdvisorOpen] = useState<boolean>(false);

  // Fetch specials from server endpoint
  useEffect(() => {
    const loadSpecials = async () => {
      try {
        const res = await fetch('/api/specials');
        if (res.ok) {
          const data = await res.json();
          if (data.specials && data.specials.length > 0) {
            setSpecials(data.specials);
          }
        }
      } catch (err) {
        console.log('Using local specials fallback');
      }
    };
    loadSpecials();
  }, []);

  const handleAddSpecial = async (newSpecialData: any) => {
    try {
      const res = await fetch('/api/specials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSpecialData)
      });
      if (res.ok) {
        const data = await res.json();
        if (data.specials) {
          setSpecials(data.specials);
          return;
        }
      }
    } catch (err) {
      console.error(err);
    }
    // Fallback local append
    const fallbackSpecial: StoreSpecial = {
      id: `sp-${Date.now()}`,
      ...newSpecialData,
      active: true
    };
    setSpecials((prev) => [fallbackSpecial, ...prev]);
  };

  const handleSelectSpecial = (special: StoreSpecial) => {
    setSelectedSpecialModal(special);
  };

  const totalViewers = cameras.reduce((sum, c) => sum + c.viewers, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAIAdvisor={() => setAiAdvisorOpen(true)}
        liveViewersTotal={totalViewers}
        nodeOnline={true}
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'cams' && (
          <LiveCameraNetwork
            cameras={cameras}
            specials={specials}
            onSelectSpecial={handleSelectSpecial}
            onNavigateToSpecials={() => setActiveTab('specials')}
          />
        )}

        {activeTab === 'specials' && (
          <SpecialsPortal
            specials={specials}
            onAddSpecial={handleAddSpecial}
            selectedSpecialModal={selectedSpecialModal}
            setSelectedSpecialModal={setSelectedSpecialModal}
          />
        )}

        {activeTab === 'tv' && <FluidMotionTV schedule={TV_SCHEDULE} />}

        {activeTab === 'wifi' && (
          <WiFiPortal
            cameras={cameras}
            specials={specials}
            onNavigateToSpecials={() => setActiveTab('specials')}
            onNavigateToCams={() => setActiveTab('cams')}
          />
        )}

        {activeTab === 'node' && <MicroNodeDashboard />}

        {activeTab === 'proposal' && <ProposalDeck />}
      </main>

      {/* AI Coastal Advisor Drawer */}
      <AICoastalAdvisor isOpen={aiAdvisorOpen} onClose={() => setAiAdvisorOpen(false)} />

      {/* Coastal Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
