import type { Gym } from "../database/entities/gym.entity";

export interface GymsRepository {
  findById(id: string): Promise<Gym | null>;
}
