import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  ForeignKey,
} from "sequelize-typescript";
import { GameSessions } from "./game_sessions.model";

@Table({
  tableName: "player_teams",
  timestamps: false,
})
export class PlayerTeams extends Model<PlayerTeams> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_player_team!: number;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.DECIMAL(15, 2),
    allowNull: false,
  })
  score!: number;

  @ForeignKey(() => GameSessions)
  @Column(DataType.INTEGER)
  id_game!: number;
}
