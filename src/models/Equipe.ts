import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "equipes",
  timestamps: true,
})
export class Equipe extends Model<Equipe> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column(DataType.STRING)
  nom!: string;
}
