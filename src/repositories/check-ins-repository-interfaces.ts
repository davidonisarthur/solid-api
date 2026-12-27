import type { CheckIn } from "../database/entities/check-in.entity";

export interface CreateCheckInData {
  userId: string;
  gymId: string;
  validatedAt?: Date | null;
}

export interface CheckInsRepository {
  findByUserIdOnDate(userId: string, date: Date): Promise<CheckIn | null>;
  create(data: CreateCheckInData): Promise<CheckIn>;
}
