import type { CheckIn } from "../database/entities/check-in.entity";

export interface CreateCheckInData {
  userId: string;
  gymId: string;
  validatedAt?: Date | null;
}

export interface CheckInsRepository {
  findById(id: string): Promise<CheckIn | null>;
  findByUserIdOnDate(userId: string, date: Date): Promise<CheckIn | null>;
  findManyByUserId(userId: string, page: number): Promise<CheckIn[]>;
  countByUserId(userId: string): Promise<number>;
  save(checkIn: CheckIn): Promise<CheckIn>;
  create(data: CreateCheckInData): Promise<CheckIn>;
}
