import "reflect-metadata";
import "dotenv/config";
import { defaults, types } from "pg";
import { DataSource } from "typeorm";
import { env } from "../env";
import { CheckIn } from "./entities/check-in.entity";
import { Gym } from "./entities/gym.entity";
import { User } from "./entities/user.entity";

// As colunas "timestamp" não guardam fuso e o now() do banco é UTC: sem isto o
// driver lê e grava as datas no fuso local do processo.
defaults.parseInputDatesAsUTC = true;
types.setTypeParser(
  types.builtins.TIMESTAMP,
  (value) => new Date(`${value.replace(" ", "T")}Z`),
);

export const AppDataSource = new DataSource({
  type: "postgres",
  url: env.DATABASE_URL,
  synchronize: env.NODE_ENV === "dev",
  logging: env.NODE_ENV === "dev",
  entities: [User, CheckIn, Gym],
  subscribers: [],
  migrations: [],
});
