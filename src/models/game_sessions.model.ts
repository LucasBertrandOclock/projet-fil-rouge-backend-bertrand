import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  ForeignKey,
} from "sequelize-typescript";
import { Questions } from "./questions.model";
import { Quiz } from "./quiz.model";
import { Users } from "./users.model";

@Table({
  tableName: "game_sessions",
  timestamps: false,
})
export class GameSessions extends Model<GameSessions> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_game!: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  code!: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  status!: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  mode!: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  created_at!: Date;

  @Column(DataType.DATE)
  started_at?: Date;

  @Column(DataType.DATE)
  ended_at?: Date;

  @ForeignKey(() => Questions)
  @Column(DataType.INTEGER)
  id_question!: number;

  @ForeignKey(() => Quiz)
  @Column(DataType.INTEGER)
  id_quiz!: number;

  @ForeignKey(() => Users)
  @Column(DataType.INTEGER)
  id_user_manager!: number;
}
