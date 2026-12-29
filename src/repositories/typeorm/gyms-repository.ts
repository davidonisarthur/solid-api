import { ILike } from "typeorm";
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

  async searchMany(query: string, page: number) {
    // "%", "_" e "\\" são curingas do LIKE e precisam ser buscados literalmente
    const escapedQuery = query.replace(/[\\%_]/g, "\\$&");

    return this.repository.find({
      where: { title: ILike(`%${escapedQuery}%`) },
      order: { title: "ASC", id: "ASC" },
      skip: (page - 1) * 20,
      take: 20,
    });
  }

  async create(data: CreateGymData) {
    return this.repository.save(data);
  }
}
