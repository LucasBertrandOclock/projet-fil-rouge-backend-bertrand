import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  ForeignKey,
} from "sequelize-typescript";
import { Users } from "./users.model";
import { Badges } from "./badges.model";

@Table({
  tableName: "users_badges",
  timestamps: false,
})
export class UsersBadges extends Model<UsersBadges> {
  @PrimaryKey
  @ForeignKey(() => Users)
  @Column(DataType.INTEGER)
  id_user!: number;

  @PrimaryKey
  @ForeignKey(() => Badges)
  @Column(DataType.INTEGER)
  id_badge!: number;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  earned_at!: Date;
}
