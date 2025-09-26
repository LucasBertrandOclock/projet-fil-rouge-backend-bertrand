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
  tableName: "refresh_tokens",
  timestamps: false,
})
export class RefreshTokens extends Model<RefreshTokens> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_refresh_token!: number;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  token!: string;

  @ForeignKey(() => Users)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  id_user!: number;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  expires_at!: Date;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  created_at!: Date;

  @Column(DataType.DATE)
  revoked_at?: Date;
}