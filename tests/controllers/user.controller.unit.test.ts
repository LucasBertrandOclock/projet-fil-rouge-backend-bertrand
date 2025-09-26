import { Request, Response, NextFunction } from 'express';
import { createUser, getUsers, getUserById, updateUser, deleteUser } from '../../src/controllers/user.controller';
import { Users } from '../../src/models/users.model';
import bcrypt from 'bcrypt';

jest.mock('../../src/models/users.model');
const MockUsers = Users as jest.Mocked<typeof Users>;

jest.mock('bcrypt');
const mockBcrypt = bcrypt as jest.Mocked<typeof bcrypt>;

describe('User Controller Unit Tests', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    req = {
      body: {},
      params: {}
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis()
    };
    next = jest.fn();
    jest.clearAllMocks();
  });

  describe('createUser', () => {
    it('should create a user successfully', async () => {
      const userData = {
        first_name: 'John',
        last_name: 'Doe',
        email: 'john@test.com',
        password: 'password123',
        role: 'Student'
      };

      req.body = userData;

      const mockUser = {
        id_user: 1,
        ...userData,
        password_hash: 'hashed_password',
        created_at: new Date(),
        toJSON: jest.fn().mockReturnValue({
          id_user: 1,
          first_name: 'John',
          last_name: 'Doe',
          email: 'john@test.com',
          role: 'Student',
          created_at: new Date()
        })
      };

      mockBcrypt.hash = jest.fn().mockResolvedValue('hashed_password');
      MockUsers.create = jest.fn().mockResolvedValue(mockUser);

      await createUser(req as Request, res as Response, next);

      expect(mockBcrypt.hash).toHaveBeenCalledWith('password123', 10);
      expect(MockUsers.create).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: expect.objectContaining({
          id_user: 1,
          first_name: 'John',
          last_name: 'Doe',
          email: 'john@test.com',
          role: 'Student'
        })
      });
    });

    it('should return 400 if password is missing', async () => {
      req.body = {
        first_name: 'John',
        last_name: 'Doe',
        email: 'john@test.com',
        role: 'Student'
      };

      await createUser(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Le mot de passe est requis',
          statusCode: 400
        })
      );
    });
  });

  describe('getUsers', () => {
    it('should return all users', async () => {
      const mockUsers = [
        {
          id_user: 1,
          first_name: 'John',
          last_name: 'Doe',
          email: 'john@test.com',
          role: 'Student'
        },
        {
          id_user: 2,
          first_name: 'Jane',
          last_name: 'Smith',
          email: 'jane@test.com',
          role: 'Teacher'
        }
      ];

      MockUsers.findAll = jest.fn().mockResolvedValue(mockUsers);

      await getUsers(req as Request, res as Response, next);

      expect(MockUsers.findAll).toHaveBeenCalledWith({
        attributes: { exclude: ['password_hash'] }
      });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        count: 2,
        data: mockUsers
      });
    });
  });

  describe('getUserById', () => {
    it('should return a user by id', async () => {
      const mockUser = {
        id_user: 1,
        first_name: 'John',
        last_name: 'Doe',
        email: 'john@test.com',
        role: 'Student'
      };

      req.params = { id: '1' };
      MockUsers.findByPk = jest.fn().mockResolvedValue(mockUser);

      await getUserById(req as Request, res as Response, next);

      expect(MockUsers.findByPk).toHaveBeenCalledWith('1', {
        attributes: { exclude: ['password_hash'] }
      });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: mockUser
      });
    });

    it('should return 404 if user not found', async () => {
      req.params = { id: '999' };
      MockUsers.findByPk = jest.fn().mockResolvedValue(null);

      await getUserById(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Utilisateur non trouvé',
          statusCode: 404
        })
      );
    });
  });

  describe('updateUser', () => {
    it('should update a user successfully', async () => {
      const updateData = {
        first_name: 'John Updated',
        last_name: 'Doe Updated'
      };

      req.params = { id: '1' };
      req.body = updateData;

      const mockUpdatedUser = {
        id_user: 1,
        ...updateData,
        email: 'john@test.com',
        role: 'Student'
      };

      MockUsers.update = jest.fn().mockResolvedValue([1]);
      MockUsers.findByPk = jest.fn().mockResolvedValue(mockUpdatedUser);

      await updateUser(req as Request, res as Response, next);

      expect(MockUsers.update).toHaveBeenCalledWith(
        updateData,
        { where: { id_user: '1' } }
      );
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        data: mockUpdatedUser
      });
    });
  });

  describe('deleteUser', () => {
    it('should delete a user successfully', async () => {
      req.params = { id: '1' };
      MockUsers.destroy = jest.fn().mockResolvedValue(1);

      await deleteUser(req as Request, res as Response, next);

      expect(MockUsers.destroy).toHaveBeenCalledWith({
        where: { id_user: '1' }
      });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        success: true,
        message: 'Utilisateur supprimé'
      });
    });

    it('should return 404 if user not found', async () => {
      req.params = { id: '999' };
      MockUsers.destroy = jest.fn().mockResolvedValue(0);

      await deleteUser(req as Request, res as Response, next);

      expect(next).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Utilisateur non trouvé',
          statusCode: 404
        })
      );
    });
  });
});