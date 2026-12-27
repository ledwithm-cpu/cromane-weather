// Domain type definitions for forecast data (weather, tides, warnings).

export interface WeatherForecastDay {
  date: string; // YYYY-MM-DD
  temp_max_c: number;
  temp_min_c: number;
  feels_like_max_c: number;
  feels_like_min_c: number;
  wind_speed_kmh: number;
  wind_direction_degrees: number;
  wind_direction: string;
  precipitation_probability: number;
  weather_code: number;
  sunrise: string | null;
  sunset: string | null;
}

export interface WindData {
  speed_knots: number;
  speed_beaufort: number;
  beaufort_label: string;
  direction: string;
  direction_degrees: number;
  temperature_c: number;
  trend: 'rising' | 'falling' | 'steady';
  precipitation_mm?: number;
  weather_code?: number;
  cloud_cover?: number;
  water_temperature_c?: number;
  feels_like_c?: number;
  sunrise?: string;
  sunset?: string;
  forecast?: WeatherForecastDay[];
}

export interface TideEvent {
  type: 'high' | 'low';
  time: string;
  height_m: number;
  timestamp?: string;
}

export interface TidePredictionPoint {
  time: string;
  height_m: number;
  timestamp: string;
}

export interface TideForecastDay {
  date: string; // YYYY-MM-DD
  events: TideEvent[];
  points?: TidePredictionPoint[];
}

export interface TideData {
  events: TideEvent[];
  current_height_m: number | null;
  state: 'rising' | 'falling' | null;
  forecast?: TideForecastDay[];
  /** True when no real tide data is available · never paired with made-up values. */
  unavailable?: boolean;
  /** True when served from the last good copy because the live fetch failed. */
  stale?: boolean;
  /** ISO time the stale copy was fetched from the Marine Institute. */
  fetched_at?: string;
}

export interface Warning {
  level: 'yellow' | 'orange' | 'red';
  headline: string;
  description: string;
  valid_until: string;
  is_thunderstorm?: boolean;
  elevated?: boolean;
}

export interface MarineWarning {
  type: string;
  area: string;
  description: string;
  active: boolean;
}
