import { Sequelize } from "sequelize-typescript";
import {
  User,
  Organisation,
  Equipe,
  Badge,
  Quiz,
  QuestionType,
  Question,
  Reponse,
  Participation,
  applyAssociations,
} from "./models/associations";

const sequelize = new Sequelize({
  dialect: "postgres",
  host: "localhost",
  port: 5432,
  username: "lucas",
  password: "azerty",
  database: "mnsquizz",
  logging: false,
  models: [
    User,
    Organisation,
    Equipe,
    Badge,
    Quiz,
    QuestionType,
    Question,
    Reponse,
    Participation,
  ],
});

applyAssociations();

export default sequelize;
