import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  ForeignKey,
} from "sequelize-typescript";
import { PlayerSessions } from "./player_sessions.model";
import { Questions } from "./questions.model";

@Table({
  tableName: "player_answers",
  timestamps: false,
})
export class PlayerAnswers extends Model<PlayerAnswers> {
  @PrimaryKey
  @Column(DataType.STRING(50))
  id_player_answer!: string;

  @Column(DataType.TEXT)
  custom_response?: string;

  @Column(DataType.INTEGER)
  is_correct?: number;

  @Column(DataType.DECIMAL(15, 2))
  time_spent?: number;

  @Column(DataType.DECIMAL(15, 2))
  points_earned?: number;

  @ForeignKey(() => PlayerSessions)
  @Column(DataType.INTEGER)
  id_player!: number;

  @ForeignKey(() => Questions)
  @Column(DataType.INTEGER)
  id_question!: number;
}
