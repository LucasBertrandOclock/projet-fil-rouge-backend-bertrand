import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
} from "sequelize-typescript";

@Table({
  tableName: "organizations",
  timestamps: false,
})
export class Organizations extends Model<Organizations> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_organization!: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  description!: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  created_at!: Date;

  @Column(DataType.DATE)
  updated_at?: Date;

  @Column(DataType.DATE)
  deleted_at?: Date;
}
