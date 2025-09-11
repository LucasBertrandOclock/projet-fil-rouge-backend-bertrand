import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "participations",
  timestamps: true,
})
export class Participation extends Model<Participation> {
  @Column(DataType.INTEGER)
  score!: number;

  @Column(DataType.INTEGER)
  temps!: number;

  @Column(DataType.DATE)
  dateParticipation!: Date;
}
