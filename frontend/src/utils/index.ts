/**
 * Utility functions
 */

/**
 * Format bearing/azimuth with direction
 */
export const formatBearing = (azimuth: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
                      'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(azimuth / 22.5) % 16;
  return directions[index];
};

/**
 * Format frequency to human-readable format
 */
export const formatFrequency = (freq: number): string => {
  if (freq >= 1e9) {
    return `${(freq / 1e9).toFixed(2)} GHz`;
  } else if (freq >= 1e6) {
    return `${(freq / 1e6).toFixed(2)} MHz`;
  } else if (freq >= 1e3) {
    return `${(freq / 1e3).toFixed(2)} kHz`;
  }
  return `${freq.toFixed(2)} Hz`;
};

/**
 * Format power/RSSI to dBm
 */
export const formatPower = (power: number): string => {
  return `${power.toFixed(2)} dBm`;
};

/**
 * Format distance
 */
export const formatDistance = (distance: number): string => {
  if (distance >= 1000) {
    return `${(distance / 1000).toFixed(2)} km`;
  }
  return `${distance.toFixed(2)} m`;
};

/**
 * Get signal quality color
 */
export const getSignalQualityColor = (snr: number): string => {
  if (snr > 20) return '#4caf50'; // Green - Excellent
  if (snr > 10) return '#8bc34a'; // Light green - Good
  if (snr > 0) return '#ffc107'; // Orange - Fair
  return '#ff1744'; // Red - Poor
};

/**
 * Get signal quality text
 */
export const getSignalQualityText = (snr: number): string => {
  if (snr > 20) return 'EXCELLENT';
  if (snr > 10) return 'GOOD';
  if (snr > 0) return 'FAIR';
  return 'POOR';
};

/**
 * Format confidence as percentage
 */
export const formatConfidence = (confidence: number): string => {
  return `${(confidence * 100).toFixed(1)}%`;
};

/**
 * Format timestamp
 */
export const formatTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString();
};

/**
 * Format date
 */
export const formatDate = (timestamp: string): string => {
  const date = new Date(timestamp);
  return date.toLocaleDateString();
};

/**
 * Calculate distance between two 3D points
 */
export const calculateDistance = (
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number
): number => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dz = z2 - z1;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
};

/**
 * Calculate bearing between two points
 */
export const calculateBearing = (
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  let bearing = Math.atan2(dx, dy) * (180 / Math.PI);
  bearing = (bearing + 360) % 360;
  return bearing;
};

/**
 * Calculate elevation angle
 */
export const calculateElevation = (
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number
): number => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dz = z2 - z1;
  const horizontalDist = Math.sqrt(dx * dx + dy * dy);
  const elevation = Math.atan2(dz, horizontalDist) * (180 / Math.PI);
  return elevation;
};

/**
 * Get status indicator color
 */
export const getStatusColor = (status: 'ONLINE' | 'OFFLINE' | 'WARNING'): string => {
  switch (status) {
    case 'ONLINE':
      return '#00ff41'; // Green
    case 'WARNING':
      return '#ffc107'; // Orange
    case 'OFFLINE':
      return '#ff1744'; // Red
    default:
      return '#666';
  }
};

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Throttle function
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let lastCallTime = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCallTime >= delay) {
      func(...args);
      lastCallTime = now;
    }
  };
};
