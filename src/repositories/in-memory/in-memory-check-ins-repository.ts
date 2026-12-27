import { isSameDay } from "date-fns";
import type { CheckIn } from "../../database/entities/check-in.entity";
import type {
  CheckInsRepository,
  CreateCheckInData,
} from "../check-ins-repository-interfaces";

export class InMemoryCheckInsRepository implements CheckInsRepository {
  private checkIns: CheckIn[] = [];

  async findByUserIdOnDate(userId: string, date: Date) {
    return (
      this.checkIns.find(
        (checkIn) =>
          checkIn.userId === userId && isSameDay(checkIn.createdAt, date),
      ) ?? null
    );
  }

  async create(data: CreateCheckInData) {
    // As relações (user, gym) não são carregadas em memória
    const checkIn = {
      id: crypto.randomUUID(),
      userId: data.userId,
      gymId: data.gymId,
      validatedAt: data.validatedAt ?? null,
      createdAt: new Date(),
    } as CheckIn;

    this.checkIns.push(checkIn);

    return checkIn;
  }
}
