export interface ISensors {
  id: number;
  location_id: number;
  code: string;
  serial: string;
  type: string;
  fw_version: string;
}

export interface ISensorInfo {
  sensor_id: number;
  ts: string;
  temperature_c: number;
  humidity_pct: number;
  voltage_v: number;
  co_ppm: number;
  light_lux: number;
  no2_ppb: number;
}