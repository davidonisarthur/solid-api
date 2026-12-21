import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from "typeorm";
import { CheckIn } from "./check-in.entity";

@Entity("gyms")
export class Gym {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "text" })
  title!: string;

  @Column({ type: "text", nullable: true })
  description!: string | null;

  @Column({ type: "text", nullable: true })
  phone!: string | null;

  @Column({ type: "decimal", precision: 10, scale: 7 })
  latitude!: string;

  @Column({ type: "decimal", precision: 10, scale: 7 })
  longitude!: string;

  @OneToMany(() => CheckIn, (checkIn) => checkIn.gym)
  checkIns!: Relation<CheckIn[]>;
}
