import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { env } from "../env";
import { User } from "./entities/user.entity";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: env.DATABASE_URL,
  synchronize: env.NODE_ENV === "dev",
  logging: env.NODE_ENV === "dev",
  entities: [User],
  subscribers: [],
  migrations: [],
});
