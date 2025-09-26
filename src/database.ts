import { Sequelize } from "sequelize-typescript";
import {
  Users,
  Organizations,
  Groups,
  Badges,
  Quiz,
  Questions,
  AnswerOptions,
  GameSessions,
  PlayerTeams,
  QuizShares,
  PlayerSessions,
  PlayerAnswers,
  GroupsUsers,
  UsersBadges,
  PlayerAnswersAnswerOptions,
  EtreFavoris,
  RefreshTokens,
  applyAssociations,
} from "./models";

const sequelize = new Sequelize({
  dialect: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: 5432,
  username: process.env.DB_USER || "lucas",
  password: process.env.DB_PASS || "azerty",
  database: process.env.DB_NAME || "mnsquizz",
  logging: false,
  models: [
    Users,
    Organizations,
    Groups,
    Badges,
    Quiz,
    Questions,
    AnswerOptions,
    GameSessions,
    PlayerTeams,
    QuizShares,
    PlayerSessions,
    PlayerAnswers,
    GroupsUsers,
    UsersBadges,
    PlayerAnswersAnswerOptions,
    EtreFavoris,
    RefreshTokens,
  ],
});

applyAssociations();

export default sequelize;
