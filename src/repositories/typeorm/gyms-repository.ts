import { AppDataSource } from "../../database/data-source";
import { Gym } from "../../database/entities/gym.entity";
import type {
  CreateGymData,
  GymsRepository,
} from "../gyms-repository-interfaces";

export class TypeOrmGymsRepository implements GymsRepository {
  private repository = AppDataSource.getRepository(Gym);

  async findById(id: string) {
    return this.repository.findOneBy({ id });
  }

  async create(data: CreateGymData) {
    return this.repository.save(data);
  }
}
