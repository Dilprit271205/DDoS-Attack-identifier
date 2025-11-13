
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrafficDataPoint, SimulationStatus } from '../types';

interface TrafficChartProps {
  data: TrafficDataPoint[];
  status: SimulationStatus;
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800/80 p-2 border border-gray-600 rounded-md font-roboto-mono text-sm">
        <p className="label text-gray-300">{`Time : ${label}`}</p>
        <p className="intro text-cyan-300">{`Packets : ${payload[0].value.toLocaleString()}`}</p>
      </div>
    );
  }
  return null;
};

const TrafficChart: React.FC<TrafficChartProps> = ({ data, status }) => {
  const strokeColor = status === SimulationStatus.Attack ? '#ef4444' : '#22d3ee';
  
  return (
    <div className="w-full h-full bg-gray-800 rounded-lg p-4 shadow-inner">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
          <XAxis dataKey="time" stroke="#a0aec0" tick={{ fontSize: 12 }} />
          <YAxis stroke="#a0aec0" tick={{ fontSize: 12 }} />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="packets"
            stroke={strokeColor}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrafficChart;