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
import { Users } from "./users.model";
import { Quiz } from "./quiz.model";

@Table({
  tableName: "quiz_shares",
  timestamps: false,
})
export class QuizShares extends Model<QuizShares> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_quiz_hares!: number;

  @Column(DataType.TEXT)
  permission?: string;

  @ForeignKey(() => Organizations)
  @Column(DataType.INTEGER)
  id_organization?: number;

  @ForeignKey(() => Users)
  @Column(DataType.INTEGER)
  id_user?: number;

  @ForeignKey(() => Quiz)
  @Column(DataType.INTEGER)
  id_quiz!: number;
}
