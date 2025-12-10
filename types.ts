export interface DeviceState {
  isConnected: boolean;
  isFlashing: boolean;
  progress: number;
  batteryLevel?: number;
  deviceName?: string;
}

export interface AppSettings {
  categoriesSelected: boolean;
  selectedFirmware: string | null;
}

export interface LogEntry {
  timestamp: string;
  message: string;
  type: 'info' | 'error' | 'success';
}