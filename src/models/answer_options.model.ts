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

@Table({
  tableName: "answer_options",
  timestamps: false,
})
export class AnswerOptions extends Model<AnswerOptions> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_answer_options!: number;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  content!: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
  })
  is_correct!: boolean;

  @Column(DataType.INTEGER)
  position_?: number;

  @Column(DataType.TEXT)
  media_url?: string;

  @Column(DataType.STRING(50))
  left_item?: string;

  @Column(DataType.STRING(50))
  right_item?: string;

  @ForeignKey(() => Questions)
  @Column(DataType.INTEGER)
  id_question!: number;
}
