import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from "typeorm";
import { Gym } from "./gym.entity";
import { User } from "./user.entity";

@Entity("check_ins")
export class CheckIn {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @CreateDateColumn({ name: "created_at", type: "timestamp" })
  createdAt!: Date;

  @Column({ name: "validated_at", type: "timestamp", nullable: true })
  validatedAt!: Date | null;

  @Column({ name: "user_id", type: "uuid" })
  userId!: string;

  @ManyToOne(() => User, (user) => user.checkIns, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: Relation<User>;

  @Column({ name: "gym_id", type: "uuid" })
  gymId!: string;

  @ManyToOne(() => Gym, (gym) => gym.checkIns, { onDelete: "CASCADE" })
  @JoinColumn({ name: "gym_id" })
  gym!: Relation<Gym>;
}
