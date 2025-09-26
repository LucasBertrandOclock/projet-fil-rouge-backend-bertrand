import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
} from "sequelize-typescript";

@Table({
  tableName: "badges",
  timestamps: false,
})
export class Badges extends Model<Badges> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_badge!: number;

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
    type: DataType.TEXT,
    allowNull: false,
  })
  icon_url!: string;
}
