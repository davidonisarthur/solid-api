import { isSameDay } from "date-fns";
import type { CheckIn } from "../../database/entities/check-in.entity";
import type {
  CheckInsRepository,
  CreateCheckInData,
} from "../check-ins-repository-interfaces";

export class InMemoryCheckInsRepository implements CheckInsRepository {
  private checkIns: CheckIn[] = [];

  async findById(id: string) {
    return this.checkIns.find((checkIn) => checkIn.id === id) ?? null;
  }

  async findByUserIdOnDate(userId: string, date: Date) {
    return (
      this.checkIns.find(
        (checkIn) =>
          checkIn.userId === userId && isSameDay(checkIn.createdAt, date),
      ) ?? null
    );
  }

  async findManyByUserId(userId: string, page: number) {
    return this.checkIns
      .filter((checkIn) => checkIn.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice((page - 1) * 20, page * 20);
  }

  async countByUserId(userId: string) {
    return this.checkIns.filter((checkIn) => checkIn.userId === userId).length;
  }

  async save(checkIn: CheckIn) {
    const index = this.checkIns.findIndex(({ id }) => id === checkIn.id);

    if (index >= 0) this.checkIns[index] = checkIn;

    return checkIn;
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
