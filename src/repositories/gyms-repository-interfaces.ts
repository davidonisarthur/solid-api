import type { Gym } from "../database/entities/gym.entity";

export interface CreateGymData {
  title: string;
  description: string | null;
  phone: string | null;
  latitude: string;
  longitude: string;
}

export interface GymsRepository {
  findById(id: string): Promise<Gym | null>;
  create(data: CreateGymData): Promise<Gym>;
}
