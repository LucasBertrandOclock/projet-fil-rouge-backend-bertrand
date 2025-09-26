import { Request, Response, NextFunction } from 'express';
import {
  isLoggedIn,
  isStudent,
  isTeacher,
  isAdmin,
  isQuizOwner,
  isGameManager,
  isOrganizationMember
} from '../../src/middlewares/login.middleware';
import ErrorHandler from '../../src/middlewares/errorHandler.middleware';

jest.mock('../../src/middlewares/errorHandler.middleware');
const mockErrorHandler = ErrorHandler as jest.Mocked<typeof ErrorHandler>;

describe('Login Middleware', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    req = {};
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis()
    };
    next = jest.fn();
    jest.clearAllMocks();
  });

  describe('isLoggedIn', () => {
    it('should call next() if user is logged in', () => {
      req.userId = 1;
      req.userRole = 'Student';

      isLoggedIn(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it('should return 401 if userId is missing', () => {
      req.userRole = 'Student';

      isLoggedIn(req as Request, res as Response, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Vous devez vous connecter'
      });
      expect(next).not.toHaveBeenCalled();
    });

    it('should return 401 if userRole is missing', () => {
      req.userId = 1;

      isLoggedIn(req as Request, res as Response, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Vous devez vous connecter'
      });
      expect(next).not.toHaveBeenCalled();
    });

    it('should return 401 if both userId and userRole are missing', () => {

      isLoggedIn(req as Request, res as Response, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Vous devez vous connecter'
      });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('isStudent', () => {
    it('should allow Student role', () => {
      req.userId = 1;
      req.userRole = 'Student';

      isStudent(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(mockErrorHandler._404).not.toHaveBeenCalled();
    });

    it('should allow Teacher role (higher privilege)', () => {
      req.userId = 1;
      req.userRole = 'Teacher';

      isStudent(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(mockErrorHandler._404).not.toHaveBeenCalled();
    });

    it('should allow Admin role (highest privilege)', () => {
      req.userId = 1;
      req.userRole = 'Admin';

      isStudent(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(mockErrorHandler._404).not.toHaveBeenCalled();
    });

    it('should deny if userId is missing', () => {
      req.userRole = 'Student';

      isStudent(req as Request, res as Response, next);

      expect(mockErrorHandler._404).toHaveBeenCalledWith(
        'Accès réservé aux étudiants et plus',
        req,
        res
      );
      expect(next).not.toHaveBeenCalled();
    });

    it('should deny unknown roles', () => {
      req.userId = 1;
      req.userRole = 'UnknownRole';

      isStudent(req as Request, res as Response, next);

      expect(mockErrorHandler._404).toHaveBeenCalledWith(
        'Accès réservé aux étudiants et plus',
        req,
        res
      );
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('isTeacher', () => {
    it('should allow Teacher role', () => {
      req.userId = 1;
      req.userRole = 'Teacher';

      isTeacher(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(mockErrorHandler._404).not.toHaveBeenCalled();
    });

    it('should allow Admin role (higher privilege)', () => {
      req.userId = 1;
      req.userRole = 'Admin';

      isTeacher(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(mockErrorHandler._404).not.toHaveBeenCalled();
    });

    it('should deny Student role', () => {
      req.userId = 1;
      req.userRole = 'Student';

      isTeacher(req as Request, res as Response, next);

      expect(mockErrorHandler._404).toHaveBeenCalledWith(
        'Accès réservé aux enseignants et administrateurs',
        req,
        res
      );
      expect(next).not.toHaveBeenCalled();
    });

    it('should deny if userId is missing', () => {
      req.userRole = 'Teacher';

      isTeacher(req as Request, res as Response, next);

      expect(mockErrorHandler._404).toHaveBeenCalledWith(
        'Accès réservé aux enseignants et administrateurs',
        req,
        res
      );
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('isAdmin', () => {
    it('should allow Admin role', () => {
      req.userId = 1;
      req.userRole = 'Admin';

      isAdmin(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(mockErrorHandler._404).not.toHaveBeenCalled();
    });

    it('should deny Teacher role', () => {
      req.userId = 1;
      req.userRole = 'Teacher';

      isAdmin(req as Request, res as Response, next);

      expect(mockErrorHandler._404).toHaveBeenCalledWith(
        'Accès réservé aux administrateurs',
        req,
        res
      );
      expect(next).not.toHaveBeenCalled();
    });

    it('should deny Student role', () => {
      req.userId = 1;
      req.userRole = 'Student';

      isAdmin(req as Request, res as Response, next);

      expect(mockErrorHandler._404).toHaveBeenCalledWith(
        'Accès réservé aux administrateurs',
        req,
        res
      );
      expect(next).not.toHaveBeenCalled();
    });

    it('should deny if userId is missing', () => {
      req.userRole = 'Admin';

      isAdmin(req as Request, res as Response, next);

      expect(mockErrorHandler._404).toHaveBeenCalledWith(
        'Accès réservé aux administrateurs',
        req,
        res
      );
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('isQuizOwner', () => {
    it('should call next() if user is logged in', () => {
      req.userId = 1;

      isQuizOwner(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it('should return 401 if userId is missing', () => {

      isQuizOwner(req as Request, res as Response, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Vous devez vous connecter'
      });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('isGameManager', () => {
    it('should call next() if user is logged in', () => {
      req.userId = 1;

      isGameManager(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it('should return 401 if userId is missing', () => {

      isGameManager(req as Request, res as Response, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Vous devez vous connecter'
      });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('isOrganizationMember', () => {
    it('should call next() if user is logged in', () => {
      req.userId = 1;

      isOrganizationMember(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it('should return 401 if userId is missing', () => {

      isOrganizationMember(req as Request, res as Response, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Vous devez vous connecter'
      });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('Role Hierarchy Tests', () => {
    it('should respect role hierarchy in isStudent', () => {
      const roles = ['Student', 'Teacher', 'Admin'];

      roles.forEach(role => {
        req.userId = 1;
        req.userRole = role;
        jest.clearAllMocks();

        isStudent(req as Request, res as Response, next);

        expect(next).toHaveBeenCalled();
        expect(mockErrorHandler._404).not.toHaveBeenCalled();
      });
    });

    it('should respect role hierarchy in isTeacher', () => {
      const allowedRoles = ['Teacher', 'Admin'];
      const deniedRoles = ['Student'];

      allowedRoles.forEach(role => {
        req.userId = 1;
        req.userRole = role;
        jest.clearAllMocks();

        isTeacher(req as Request, res as Response, next);

        expect(next).toHaveBeenCalled();
        expect(mockErrorHandler._404).not.toHaveBeenCalled();
      });

      deniedRoles.forEach(role => {
        req.userId = 1;
        req.userRole = role;
        jest.clearAllMocks();

        isTeacher(req as Request, res as Response, next);

        expect(mockErrorHandler._404).toHaveBeenCalled();
        expect(next).not.toHaveBeenCalled();
      });
    });
  });
});