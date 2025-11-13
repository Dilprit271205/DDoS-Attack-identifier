
export interface TrafficDataPoint {
  time: string;
  packets: number;
}

export enum SimulationStatus {
  Normal = 'NORMAL',
  Attack = 'ATTACK',
  Resolving = 'RESOLVING',
}