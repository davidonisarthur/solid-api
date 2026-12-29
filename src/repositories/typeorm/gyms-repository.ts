import { ILike } from "typeorm";
import { AppDataSource } from "../../database/data-source";
import { Gym } from "../../database/entities/gym.entity";
import type {
  CreateGymData,
  FindNearbyGymsData,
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

  async findManyNearby({
    latitude,
    longitude,
    maxDistanceInMeters,
    page,
  }: FindNearbyGymsData) {
    // Haversine, a mesma fórmula de getDistanceInMeters
    const distance = `2 * 6371000 * asin(sqrt(
      power(sin(radians(gym.latitude - :latitude) / 2), 2) +
      cos(radians(:latitude)) * cos(radians(gym.latitude)) *
      power(sin(radians(gym.longitude - :longitude) / 2), 2)
    ))`;

    return this.repository
      .createQueryBuilder("gym")
      .where(`${distance} <= :maxDistanceInMeters`)
      .setParameters({ latitude, longitude, maxDistanceInMeters })
      .orderBy(distance, "ASC")
      .addOrderBy("gym.id", "ASC")
      .offset((page - 1) * 20)
      .limit(20)
      .getMany();
  }

  async create(data: CreateGymData) {
    return this.repository.save(data);
  }
}
