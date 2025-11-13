
import React from 'react';
import { SimulationStatus } from '../types';
import { ShieldCheck, ShieldAlert, ShieldX } from 'lucide-react';

interface HeaderProps {
  status: SimulationStatus;
}

const Header: React.FC<HeaderProps> = ({ status }) => {
  const getStatusIndicator = () => {
    switch (status) {
      case SimulationStatus.Normal:
        return {
          text: 'SYSTEM NOMINAL',
          color: 'text-green-400',
          icon: <ShieldCheck className="w-5 h-5" />,
        };
      case SimulationStatus.Attack:
        return {
          text: 'DDOS ATTACK DETECTED',
          color: 'text-red-500 animate-pulse',
          icon: <ShieldAlert className="w-5 h-5" />,
        };
      case SimulationStatus.Resolving:
         return {
          text: 'MITIGATION IN PROGRESS',
          color: 'text-yellow-400',
          icon: <ShieldX className="w-5 h-5" />,
        };
      default:
        return {
          text: 'UNKNOWN',
          color: 'text-gray-500',
          icon: <ShieldCheck className="w-5 h-5" />,
        };
    }
  };

  const { text, color, icon } = getStatusIndicator();

  return (
    <header className="bg-gray-800/50 backdrop-blur-sm p-4 shadow-lg sticky top-0 z-10 border-b border-gray-700">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-white tracking-wider">
          NetGuard<span className="text-blue-400">.io</span>
        </h1>
        <div className={`flex items-center space-x-2 font-roboto-mono text-sm font-bold ${color}`}>
          {icon}
          <span>{text}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;