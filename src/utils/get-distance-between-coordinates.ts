export interface Coordinate {
  latitude: number;
  longitude: number;
}

const EARTH_RADIUS_IN_METERS = 6_371_000;

// Fórmula de haversine
export function getDistanceInMeters(from: Coordinate, to: Coordinate) {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

  const latitudeDelta = toRadians(to.latitude - from.latitude);
  const longitudeDelta = toRadians(to.longitude - from.longitude);

  const a =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(toRadians(from.latitude)) *
      Math.cos(toRadians(to.latitude)) *
      Math.sin(longitudeDelta / 2) ** 2;

  return 2 * EARTH_RADIUS_IN_METERS * Math.asin(Math.sqrt(a));
}
