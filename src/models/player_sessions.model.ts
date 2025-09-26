import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  ForeignKey,
} from "sequelize-typescript";
import { PlayerTeams } from "./player_teams.model";
import { GameSessions } from "./game_sessions.model";
import { Users } from "./users.model";

@Table({
  tableName: "player_sessions",
  timestamps: false,
})
export class PlayerSessions extends Model<PlayerSessions> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id_player!: number;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  joined_at!: Date;

  @ForeignKey(() => PlayerTeams)
  @Column(DataType.INTEGER)
  id_player_team?: number;

  @ForeignKey(() => GameSessions)
  @Column(DataType.INTEGER)
  id_game!: number;

  @ForeignKey(() => Users)
  @Column(DataType.INTEGER)
  id_user!: number;
}
