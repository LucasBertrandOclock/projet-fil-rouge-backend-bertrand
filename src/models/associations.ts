import { Users } from "./users.model";
import { Organizations } from "./organizations.model";
import { Groups } from "./groups.model";
import { Quiz } from "./quiz.model";
import { Questions } from "./questions.model";
import { AnswerOptions } from "./answer_options.model";
import { Badges } from "./badges.model";
import { GameSessions } from "./game_sessions.model";
import { PlayerTeams } from "./player_teams.model";
import { QuizShares } from "./quiz_shares.model";
import { PlayerSessions } from "./player_sessions.model";
import { PlayerAnswers } from "./player_answers.model";
import { GroupsUsers } from "./groups_users.model";
import { UsersBadges } from "./users_badges.model";
import { PlayerAnswersAnswerOptions } from "./playerAnswers_answerOptions.model";
import { EtreFavoris } from "./etre_favoris.model";
import { RefreshTokens } from "./refresh_tokens.model";

export function applyAssociations() {
  Users.hasMany(Quiz, { foreignKey: "id_user" });
  Quiz.belongsTo(Users, { foreignKey: "id_user" });

  Organizations.hasMany(Groups, { foreignKey: "id_organization" });
  Groups.belongsTo(Organizations, { foreignKey: "id_organization" });

  Quiz.hasMany(Questions, { foreignKey: "id_quiz" });
  Questions.belongsTo(Quiz, { foreignKey: "id_quiz" });

  Questions.hasMany(AnswerOptions, { foreignKey: "id_question" });
  AnswerOptions.belongsTo(Questions, { foreignKey: "id_question" });

  Quiz.hasMany(GameSessions, { foreignKey: "id_quiz" });
  GameSessions.belongsTo(Quiz, { foreignKey: "id_quiz" });

  Users.hasMany(GameSessions, { foreignKey: "id_user_manager" });
  GameSessions.belongsTo(Users, { foreignKey: "id_user_manager" });

  Questions.hasMany(GameSessions, { foreignKey: "id_question" });
  GameSessions.belongsTo(Questions, { foreignKey: "id_question" });

  GameSessions.hasMany(PlayerTeams, { foreignKey: "id_game" });
  PlayerTeams.belongsTo(GameSessions, { foreignKey: "id_game" });

  GameSessions.hasMany(PlayerSessions, { foreignKey: "id_game" });
  PlayerSessions.belongsTo(GameSessions, { foreignKey: "id_game" });

  Users.hasMany(PlayerSessions, { foreignKey: "id_user" });
  PlayerSessions.belongsTo(Users, { foreignKey: "id_user" });

  PlayerTeams.hasMany(PlayerSessions, { foreignKey: "id_player_team" });
  PlayerSessions.belongsTo(PlayerTeams, { foreignKey: "id_player_team" });

  PlayerSessions.hasMany(PlayerAnswers, { foreignKey: "id_player" });
  PlayerAnswers.belongsTo(PlayerSessions, { foreignKey: "id_player" });

  Questions.hasMany(PlayerAnswers, { foreignKey: "id_question" });
  PlayerAnswers.belongsTo(Questions, { foreignKey: "id_question" });

  PlayerAnswers.belongsToMany(AnswerOptions, {
    through: PlayerAnswersAnswerOptions,
    foreignKey: "id_player_answer",
    otherKey: "id_answer_options",
  });
  AnswerOptions.belongsToMany(PlayerAnswers, {
    through: PlayerAnswersAnswerOptions,
    foreignKey: "id_answer_options",
    otherKey: "id_player_answer",
  });

  Users.belongsToMany(Groups, {
    through: GroupsUsers,
    foreignKey: "id_user",
    otherKey: "id_group",
  });
  Groups.belongsToMany(Users, {
    through: GroupsUsers,
    foreignKey: "id_group",
    otherKey: "id_user",
  });

  Users.belongsToMany(Badges, {
    through: UsersBadges,
    foreignKey: "id_user",
    otherKey: "id_badge",
  });
  Badges.belongsToMany(Users, {
    through: UsersBadges,
    foreignKey: "id_badge",
    otherKey: "id_user",
  });

  Users.belongsToMany(Quiz, {
    through: EtreFavoris,
    foreignKey: "id_user",
    otherKey: "id_quiz",
  });
  Quiz.belongsToMany(Users, {
    through: EtreFavoris,
    foreignKey: "id_quiz",
    otherKey: "id_user",
  });

  Quiz.hasMany(QuizShares, { foreignKey: "id_quiz" });
  QuizShares.belongsTo(Quiz, { foreignKey: "id_quiz" });

  Organizations.hasMany(QuizShares, { foreignKey: "id_organization" });
  QuizShares.belongsTo(Organizations, { foreignKey: "id_organization" });

  Users.hasMany(QuizShares, { foreignKey: "id_user" });
  QuizShares.belongsTo(Users, { foreignKey: "id_user" });

  Users.hasMany(RefreshTokens, { foreignKey: "id_user" });
  RefreshTokens.belongsTo(Users, { foreignKey: "id_user" });
}

export {
  Users,
  Organizations,
  Groups,
  Quiz,
  Questions,
  AnswerOptions,
  Badges,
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
};
