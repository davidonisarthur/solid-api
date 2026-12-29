import { endOfDay, startOfDay } from "date-fns";
import { Between } from "typeorm";
import { AppDataSource } from "../../database/data-source";
import { CheckIn } from "../../database/entities/check-in.entity";
import type {
  CheckInsRepository,
  CreateCheckInData,
} from "../check-ins-repository-interfaces";

export class TypeOrmCheckInsRepository implements CheckInsRepository {
  private repository = AppDataSource.getRepository(CheckIn);

  async findByUserIdOnDate(userId: string, date: Date) {
    return this.repository.findOneBy({
      userId,
      createdAt: Between(startOfDay(date), endOfDay(date)),
    });
  }

  async findManyByUserId(userId: string, page: number) {
    return this.repository.find({
      where: { userId },
      order: { createdAt: "DESC" },
      skip: (page - 1) * 20,
      take: 20,
    });
  }

  async countByUserId(userId: string) {
    return this.repository.countBy({ userId });
  }

  async create(data: CreateCheckInData) {
    return this.repository.save(data);
  }
}
