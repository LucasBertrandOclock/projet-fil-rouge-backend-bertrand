import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  ForeignKey,
} from "sequelize-typescript";
import { Users } from "./users.model";

@Table({
  tableName: "quiz",
  timestamps: false,
})
export class Quiz extends Model<Quiz> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_quiz!: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  title!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  description!: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  type!: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
  })
  is_public!: boolean;

  @Column(DataType.DATE)
  scheduled_from?: Date;

  @Column(DataType.DATE)
  scheduled_to?: Date;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  created_at!: Date;

  @Column(DataType.DATE)
  updated_at?: Date;

  @Column(DataType.DATE)
  deleted_at?: Date;

  @ForeignKey(() => Users)
  @Column(DataType.INTEGER)
  id_user!: number;
}
