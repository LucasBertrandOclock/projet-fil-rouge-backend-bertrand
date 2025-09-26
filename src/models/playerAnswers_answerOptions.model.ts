import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  ForeignKey,
} from "sequelize-typescript";
import { AnswerOptions } from "./answer_options.model";
import { PlayerAnswers } from "./player_answers.model";

@Table({
  tableName: "playerAnswers_answerOptions",
  timestamps: false,
})
export class PlayerAnswersAnswerOptions extends Model<PlayerAnswersAnswerOptions> {
  @PrimaryKey
  @ForeignKey(() => AnswerOptions)
  @Column(DataType.INTEGER)
  id_answer_options!: number;

  @PrimaryKey
  @ForeignKey(() => PlayerAnswers)
  @Column(DataType.STRING(50))
  id_player_answer!: string;
}
