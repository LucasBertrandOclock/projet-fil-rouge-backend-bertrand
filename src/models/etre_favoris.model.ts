import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  ForeignKey,
} from "sequelize-typescript";
import { Users } from "./users.model";
import { Quiz } from "./quiz.model";

@Table({
  tableName: "etre_favoris",
  timestamps: false,
})
export class EtreFavoris extends Model<EtreFavoris> {
  @PrimaryKey
  @ForeignKey(() => Users)
  @Column(DataType.INTEGER)
  id_user!: number;

  @PrimaryKey
  @ForeignKey(() => Quiz)
  @Column(DataType.INTEGER)
  id_quiz!: number;
}
