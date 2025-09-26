import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  ForeignKey,
} from "sequelize-typescript";
import { Organizations } from "./organizations.model";

@Table({
  tableName: "groups",
  timestamps: false,
})
export class Groups extends Model<Groups> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_group!: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  created_at!: Date;

  @Column(DataType.DATE)
  deleted_at?: Date;

  @ForeignKey(() => Organizations)
  @Column(DataType.INTEGER)
  id_organization!: number;
}
