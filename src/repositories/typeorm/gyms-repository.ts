import { AppDataSource } from "../../database/data-source";
import { Gym } from "../../database/entities/gym.entity";
import type { GymsRepository } from "../gyms-repository-interfaces";

export class TypeOrmGymsRepository implements GymsRepository {
  private repository = AppDataSource.getRepository(Gym);

  async findById(id: string) {
    return this.repository.findOneBy({ id });
  }
}
