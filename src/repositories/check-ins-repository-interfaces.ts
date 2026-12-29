import type { CheckIn } from "../database/entities/check-in.entity";

export interface CreateCheckInData {
  userId: string;
  gymId: string;
  validatedAt?: Date | null;
}

export interface CheckInsRepository {
  findByUserIdOnDate(userId: string, date: Date): Promise<CheckIn | null>;
  findManyByUserId(userId: string, page: number): Promise<CheckIn[]>;
  countByUserId(userId: string): Promise<number>;
  create(data: CreateCheckInData): Promise<CheckIn>;
}
