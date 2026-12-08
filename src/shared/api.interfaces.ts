export interface Camera {
  model: string
  online: boolean
  stream: boolean
  lastImageAt: string
  imageUrl: string
  thumbnail: string
}

export interface Cpu {
  model: string
  cores: number
  frequency: number
  usage: number
  temperature: number
  loadAverage: number[]
}

export interface Memory {
  total: number
  used: number
  available: number
  usagePercent: number
}

export interface Storage {
  device: string
  filesystem: string
  total: number
  used: number
  available: number
  usagePercent: number
}

export interface Gpu {
  model: string
  frequency: number | null
  usage: number | null
}

export interface Network {
  interface: string
  connected: boolean
  ipAddress: string
  signalStrength: number
  rxBytes: number
  txBytes: number
}

export interface Power {
  voltage: number | null
  throttled: boolean
  throttlingStatus: string
}

export interface System {
  online: boolean
  model: string
  hostname: string
  operatingSystem: string
  kernelVersion: string
  architecture: string
  cpu: Cpu
  memory: Memory
  storage: Storage
  gpu: Gpu
  network: Network
  power: Power
  uptime: number
  lastUpdatedAt: string
}

export interface SensorMeasurement {
  temperature: number
  humidity: number
  pressure: number
  date: string
}

export interface Sensor {
  id: number
  name: string
  model: string
  location: string
  i2cAddress: string
  online: boolean
  temperature: number
  humidity: number
  pressure: number
  date: string
  history: SensorMeasurement[]
}

export interface CapturedImage {
  id: number
  url: string
  thumbnail: string
  date: string
  confidence: number
  size: number
}
