import type { Gym } from "../database/entities/gym.entity";

export interface CreateGymData {
  title: string;
  description: string | null;
  phone: string | null;
  latitude: string;
  longitude: string;
}

export interface FindNearbyGymsData {
  latitude: number;
  longitude: number;
  maxDistanceInMeters: number;
  page: number;
}

export interface GymsRepository {
  findById(id: string): Promise<Gym | null>;
  searchMany(query: string, page: number): Promise<Gym[]>;
  findManyNearby(data: FindNearbyGymsData): Promise<Gym[]>;
  create(data: CreateGymData): Promise<Gym>;
}
