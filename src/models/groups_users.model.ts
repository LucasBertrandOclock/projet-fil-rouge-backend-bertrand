import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  ForeignKey,
} from "sequelize-typescript";
import { Users } from "./users.model";
import { Groups } from "./groups.model";

@Table({
  tableName: "groups_users",
  timestamps: false,
})
export class GroupsUsers extends Model<GroupsUsers> {
  @PrimaryKey
  @ForeignKey(() => Users)
  @Column(DataType.INTEGER)
  id_user!: number;

  @PrimaryKey
  @ForeignKey(() => Groups)
  @Column(DataType.INTEGER)
  id_group!: number;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  created_at!: Date;

  @Column(DataType.DATE)
  deleted_at?: Date;
}
