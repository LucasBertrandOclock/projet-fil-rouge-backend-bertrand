import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "quiz",
  timestamps: true,
})
export class Quiz extends Model<Quiz> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column(DataType.STRING)
  titre!: string;

  @Column(DataType.TEXT)
  description!: string;

  @Column(DataType.BOOLEAN)
  isPublic!: boolean;

  @Column({
    type: DataType.ENUM("facile", "moyen", "difficile"),
    allowNull: false,
    defaultValue: "facile",
  })
  niveau!: string;
}
