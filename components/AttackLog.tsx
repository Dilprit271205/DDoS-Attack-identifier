
import React from 'react';
import { SimulationStatus } from '../types';

interface AttackLogProps {
  analysis: string;
  isLoading: boolean;
  status: SimulationStatus;
}

const AttackLog: React.FC<AttackLogProps> = ({ analysis, isLoading, status }) => {
  const renderContent = () => {
    if (status === SimulationStatus.Normal) {
      return (
        <div className="text-center text-gray-400">
          <p className="text-lg">Network status is normal.</p>
          <p>System is monitoring for threats.</p>
        </div>
      );
    }
    
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
          <p className="text-blue-300">Analyzing attack signature with Gemini AI...</p>
        </div>
      );
    }

    if (analysis) {
      // A simple markdown-to-html parser for this specific use case
      const htmlAnalysis = analysis
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-blue-300">$1</strong>') // Bold
        .replace(/`([^`]+)`/g, '<code class="bg-gray-700 text-yellow-300 rounded px-1 py-0.5 font-roboto-mono text-sm">$1</code>') // Inline code
        .replace(/(\n\s*-\s)/g, '</li><li class="mt-1">') // List items
        .replace(/<\/li>/, '') // Remove first incorrect closing tag
        .replace(/<li/,'<ul class="list-disc list-inside mt-2 space-y-1"> <li'); // Wrap in ul
        
      return (
         <div className="prose prose-invert max-w-none text-gray-300" dangerouslySetInnerHTML={{ __html: htmlAnalysis + '</ul>' }} />
      )
    }

    if (status === SimulationStatus.Attack && !analysis && !isLoading) {
       return <p className="text-yellow-400">Waiting for attack analysis...</p>;
    }

    return null;
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-inner min-h-[150px] flex flex-col">
      <h3 className="text-lg font-bold text-gray-200 mb-2 border-b border-gray-700 pb-2">Threat Analysis Log</h3>
      <div className="flex-grow flex items-center justify-center">
        {renderContent()}
      </div>
    </div>
  );
};

export default AttackLog;