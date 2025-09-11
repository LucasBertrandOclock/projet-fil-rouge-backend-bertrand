import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "reponses",
  timestamps: true,
})
export class Reponse extends Model<Reponse> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column(DataType.STRING)
  libelle!: string;

  @Column(DataType.BOOLEAN)
  isCorrect!: boolean;
}
