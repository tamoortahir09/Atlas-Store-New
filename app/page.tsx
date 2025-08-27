'use client';

import { Suspense } from 'react';
import AppContent from './AppContent';
import Hero from '../components/Hero';
import PlaytimeTracker from '../components/PlaytimeTracker';
import ServerConnect from '../components/ServerConnect';
import VideoSection from '../components/VideoSection';
import StoreSection from '../components/StoreSection';
import ClansSection from '../components/ClansSection';
import DevTools from '../components/DevTools';

export default function App() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <Hero />
      <ServerConnect />
      {/* <VideoSection /> */}
      <StoreSection />
      <PlaytimeTracker />
      {/* <ClansSection /> */}
      {/* Development Tools - Only visible in development */}
      <DevTools />
    </Suspense>
  );
}
