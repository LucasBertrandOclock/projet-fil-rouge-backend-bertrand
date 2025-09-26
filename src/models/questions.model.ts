import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, ForeignKey } from 'sequelize-typescript';
import { Quiz } from './quiz.model';

@Table({
  tableName: 'questions',
  timestamps: false
})
export class Questions extends Model<Questions> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_question!: number;

  @Column({
    type: DataType.TEXT,
    allowNull: false
  })
  content!: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: false
  })
  type!: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: false
  })
  level!: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  points!: number;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  created_at!: Date;

  @Column(DataType.DATE)
  updated_at?: Date;

  @ForeignKey(() => Quiz)
  @Column(DataType.INTEGER)
  id_quiz!: number;
}
