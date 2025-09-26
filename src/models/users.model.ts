import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  Unique,
} from "sequelize-typescript";

@Table({
  tableName: "users",
  timestamps: false,
})
export class Users extends Model<Users> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_user!: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  first_name!: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  last_name!: string;

  @Unique
  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  email!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  password_hash!: string;

  @Column(DataType.TEXT)
  avatar_url?: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  role!: string;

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
