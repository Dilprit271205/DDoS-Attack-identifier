
import React, { useState, useEffect, useCallback } from 'react';
import { TrafficDataPoint, SimulationStatus } from '../types';
import Header from './Header';
import TrafficChart from './TrafficChart';
import MetricsCard from './MetricsCard';
import AttackLog from './AttackLog';
import { analyzeAttackTraffic } from '../services/geminiService';
import useNetworkSimulation from '../hooks/useNetworkSimulation';
import { ShieldCheck, ShieldAlert, Wifi, Zap } from 'lucide-react';

const AttackButton: React.FC<{ status: SimulationStatus; onClick: () => void }> = ({ status, onClick }) => {
  const isAttack = status === SimulationStatus.Attack;
  const isNormal = status === SimulationStatus.Normal;

  const buttonText = isAttack ? 'Resolve Attack' : 'Simulate DDoS Attack';
  const buttonIcon = isAttack ? <ShieldCheck className="mr-2 h-5 w-5" /> : <ShieldAlert className="mr-2 h-5 w-5" />;
  const buttonClass = isAttack 
    ? 'bg-green-600 hover:bg-green-700' 
    : 'bg-red-600 hover:bg-red-700';

  return (
    <button
      onClick={onClick}
      disabled={!isNormal && !isAttack}
      className={`w-full flex items-center justify-center px-6 py-4 text-lg font-bold text-white rounded-lg shadow-lg transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${buttonClass}`}
    >
      {buttonIcon}
      {buttonText}
    </button>
  );
};


const Dashboard: React.FC = () => {
  const [geminiAnalysis, setGeminiAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  
  const handleAttackStateChange = useCallback(async (status: SimulationStatus, metrics: { packets: number; bandwidth: number }) => {
    if (status === SimulationStatus.Attack) {
      setIsAnalyzing(true);
      setGeminiAnalysis('');
      const attackSummary = `Simulated DDoS attack detected. Peak traffic: ${metrics.packets.toFixed(0)} packets/sec. Estimated bandwidth: ${metrics.bandwidth.toFixed(2)} Gbps.`;
      try {
        const analysis = await analyzeAttackTraffic(attackSummary);
        setGeminiAnalysis(analysis);
      } catch (error) {
        console.error("Gemini analysis failed:", error);
        setGeminiAnalysis("Error: Could not retrieve analysis from Gemini API. Please check your API key and network connection.");
      } finally {
        setIsAnalyzing(false);
      }
    } else if (status === SimulationStatus.Normal) {
        // Clear analysis when attack is resolved
        setGeminiAnalysis('');
    }
  }, []);

  const {
    trafficData,
    status,
    metrics,
    toggleAttack,
  } = useNetworkSimulation(handleAttackStateChange);

  return (
    <div className="flex flex-col min-h-screen">
      <Header status={status} />
      <main className="flex-grow p-4 md:p-6 space-y-6">
        <div className="h-64 md:h-80 w-full">
            <TrafficChart data={trafficData} status={status} />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <MetricsCard
            title="Packets/sec"
            value={metrics.packets.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            icon={<Zap className="w-8 h-8 text-yellow-400" />}
            status={status}
          />
          <MetricsCard
            title="Bandwidth"
            value={`${metrics.bandwidth.toFixed(2)} Gbps`}
            icon={<Wifi className="w-8 h-8 text-blue-400" />}
            status={status}
          />
          <MetricsCard
            title="Connections"
            value={metrics.connections.toLocaleString()}
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
            status={status}
          />
          <MetricsCard
            title="Latency"
            value={`${metrics.latency.toFixed(0)} ms`}
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
            status={status}
          />
        </div>

        <AttackLog analysis={geminiAnalysis} isLoading={isAnalyzing} status={status} />
      </main>
      <footer className="sticky bottom-0 bg-gray-900/80 backdrop-blur-sm p-4 border-t border-gray-700">
        <AttackButton status={status} onClick={toggleAttack} />
      </footer>
    </div>
  );
};

export default Dashboard;