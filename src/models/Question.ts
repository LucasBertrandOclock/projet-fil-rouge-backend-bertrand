import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "questions",
  timestamps: true,
})
export class Question extends Model<Question> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column(DataType.STRING)
  libelle!: string;
}
