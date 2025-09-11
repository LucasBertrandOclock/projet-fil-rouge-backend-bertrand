import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "question_types",
  timestamps: false,
})
export class QuestionType extends Model<QuestionType> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column(DataType.STRING)
  libelle!: string;
}
