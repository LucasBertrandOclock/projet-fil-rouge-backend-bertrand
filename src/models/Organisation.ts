import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "organisations",
  timestamps: true,
})
export class Organisation extends Model<Organisation> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column(DataType.STRING)
  nom!: string;

  @Column(DataType.TEXT)
  description?: string;
}
