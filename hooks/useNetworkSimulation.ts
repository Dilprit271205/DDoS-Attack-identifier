
import { useState, useEffect, useRef, useCallback } from 'react';
import { TrafficDataPoint, SimulationStatus } from '../types';

const MAX_DATA_POINTS = 30;

const generateDataPoint = (isAttack: boolean): number => {
  if (isAttack) {
    return 8000 + Math.random() * 4000; // 8,000 - 12,000 packets
  }
  return 100 + Math.random() * 400; // 100 - 500 packets
};

const useNetworkSimulation = (onAttackStateChange: (status: SimulationStatus, metrics: { packets: number; bandwidth: number }) => void) => {
  const [trafficData, setTrafficData] = useState<TrafficDataPoint[]>([]);
  const [status, setStatus] = useState<SimulationStatus>(SimulationStatus.Normal);
  const [metrics, setMetrics] = useState({ packets: 0, bandwidth: 0, connections: 0, latency: 0 });
  const intervalRef = useRef<number | null>(null);
  
  const onAttackStateChangeRef = useRef(onAttackStateChange);
  useEffect(() => {
    onAttackStateChangeRef.current = onAttackStateChange;
  }, [onAttackStateChange]);

  const runSimulation = useCallback(() => {
    const isAttack = status === SimulationStatus.Attack;
    const packets = generateDataPoint(isAttack);
    const bandwidth = (packets * 1500 * 8) / 1e9; // Gbps
    const connections = isAttack ? 50000 + Math.random() * 25000 : 1000 + Math.random() * 500;
    const latency = isAttack ? 300 + Math.random() * 200 : 20 + Math.random() * 10;

    setMetrics({
      packets,
      bandwidth,
      connections: Math.round(connections),
      latency,
    });

    setTrafficData(prevData => {
      const newData = [
        ...prevData,
        {
          time: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          packets: Math.round(packets),
        },
      ];
      return newData.length > MAX_DATA_POINTS ? newData.slice(1) : newData;
    });
  }, [status]);
  
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = window.setInterval(runSimulation, 1000);
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [runSimulation]);

  const toggleAttack = useCallback(() => {
    if (status === SimulationStatus.Normal) {
      setStatus(SimulationStatus.Attack);
       // We call the callback immediately on state change
       const peakPackets = 10000; // Simulate a peak for the report
       const peakBandwidth = (peakPackets * 1500 * 8) / 1e9;
       onAttackStateChangeRef.current(SimulationStatus.Attack, { packets: peakPackets, bandwidth: peakBandwidth });
    } else if (status === SimulationStatus.Attack) {
      setStatus(SimulationStatus.Resolving);
      setTimeout(() => {
        setStatus(SimulationStatus.Normal);
        onAttackStateChangeRef.current(SimulationStatus.Normal, { packets: 0, bandwidth: 0 });
      }, 2000); // Simulate resolution delay
    }
  }, [status]);

  return { trafficData, status, metrics, toggleAttack };
};

export default useNetworkSimulation;