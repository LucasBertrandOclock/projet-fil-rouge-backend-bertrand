import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "badges",
  timestamps: true,
})
export class Badge extends Model<Badge> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column(DataType.STRING)
  nom!: string;

  @Column(DataType.STRING)
  description!: string;

  @Column(DataType.STRING)
  icone!: string;
}
