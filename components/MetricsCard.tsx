
import React from 'react';
import { SimulationStatus } from '../types';

interface MetricsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  status: SimulationStatus;
}

const MetricsCard: React.FC<MetricsCardProps> = ({ title, value, icon, status }) => {
  const borderColor = status === SimulationStatus.Attack ? 'border-red-500/50' : 'border-gray-700';
  const valueColor = status === SimulationStatus.Attack ? 'text-red-400' : 'text-gray-100';

  return (
    <div className={`bg-gray-800 p-4 rounded-lg shadow-lg flex items-center space-x-4 border ${borderColor} transition-colors duration-300`}>
      <div className="flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-medium text-gray-400">{title}</h3>
        <p className={`text-2xl font-bold font-roboto-mono ${valueColor}`}>{value}</p>
      </div>
    </div>
  );
};

export default MetricsCard;