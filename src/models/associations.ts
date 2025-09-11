import { User } from "./User";
import { Organisation } from "./Organisation";
import { Equipe } from "./Equipe";
import { Badge } from "./Badge";
import { Quiz } from "./Quiz";
import { QuestionType } from "./QuestionType";
import { Question } from "./Question";
import { Reponse } from "./Reponse";
import { Participation } from "./Participation";

/* ==================[ Relations ]================== */
export const applyAssociations = () => {
  // Organisation 1—N Equipe
  Organisation.hasMany(Equipe, { foreignKey: "organisationId" });
  Equipe.belongsTo(Organisation, { foreignKey: "organisationId" });

  // Equipe 1—N User
  Equipe.hasMany(User, { foreignKey: "equipeId" });
  User.belongsTo(Equipe, { foreignKey: "equipeId" });

  // Equipe N—N Quiz
  Equipe.belongsToMany(Quiz, { through: "EquipeQuiz" });
  Quiz.belongsToMany(Equipe, { through: "EquipeQuiz" });

  // User (créateur) 1—N Quiz
  User.hasMany(Quiz, { foreignKey: "creatorId" });
  Quiz.belongsTo(User, { as: "creator", foreignKey: "creatorId" });

  // User N—N Badge
  User.belongsToMany(Badge, { through: "UserBadge" });
  Badge.belongsToMany(User, { through: "UserBadge" });

  // User N—N Quiz via Participation
  User.belongsToMany(Quiz, { through: Participation });
  Quiz.belongsToMany(User, { through: Participation });

  // Quiz 1—N Question
  Quiz.hasMany(Question, { foreignKey: "quizId" });
  Question.belongsTo(Quiz, { foreignKey: "quizId" });

  // Question 1—N Reponse
  Question.hasMany(Reponse, { foreignKey: "questionId" });
  Reponse.belongsTo(Question, { foreignKey: "questionId" });

  // QuestionType 1—N Question
  QuestionType.hasMany(Question, { foreignKey: "questionTypeId" });
  Question.belongsTo(QuestionType, { foreignKey: "questionTypeId" });

  console.log("✅ Associations appliquées entre les modèles.");
};

export {
  User,
  Organisation,
  Equipe,
  Badge,
  Quiz,
  QuestionType,
  Question,
  Reponse,
  Participation,
};
