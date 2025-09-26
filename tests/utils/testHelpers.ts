import request from 'supertest';
import testApp from '../testApp';
import { createToken } from '../../src/utils/token.utils';
import { UserRole } from '../../src/types';

export { testApp };

export const mockUsers = {
  student: {
    userId: 1,
    role: 'Student' as UserRole,
    email: 'student@test.com'
  },
  teacher: {
    userId: 2,
    role: 'Teacher' as UserRole,
    email: 'teacher@test.com'
  },
  admin: {
    userId: 3,
    role: 'Admin' as UserRole,
    email: 'admin@test.com'
  }
};

export const generateTestToken = (user: typeof mockUsers.student) => {
  return createToken(user);
};

export const getAuthHeaders = (userType: keyof typeof mockUsers) => {
  const token = generateTestToken(mockUsers[userType]);
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
};

export const makeAuthenticatedRequest = (
  method: 'get' | 'post' | 'put' | 'delete',
  endpoint: string,
  userType: keyof typeof mockUsers = 'student',
  data?: any
) => {
  const req = request(testApp)[method](endpoint)
    .set(getAuthHeaders(userType));

  if (data && (method === 'post' || method === 'put')) {
    req.send(data);
  }

  return req;
};

export const makeUnauthenticatedRequest = (
  method: 'get' | 'post' | 'put' | 'delete',
  endpoint: string,
  data?: any
) => {
  const req = request(testApp)[method](endpoint);

  if (data && (method === 'post' || method === 'put')) {
    req.send(data);
  }

  return req;
};

export const mockSequelizeModel = {
  findAll: jest.fn(),
  findByPk: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  destroy: jest.fn(),
  count: jest.fn()
};

export const testUserData = {
  first_name: 'John',
  last_name: 'Doe',
  email: 'john.doe@test.com',
  password: 'TestPassword123',
  role: 'Student' as UserRole
};

export const testQuizData = {
  title: 'Test Quiz',
  description: 'This is a test quiz for unit testing',
  type: 'MCQ' as const,
  is_public: true
};

export const testQuestionData = {
  content: 'What is the capital of France?',
  type: 'MCQ' as const,
  level: 'Easy' as const,
  points: 10,
  id_quiz: 1
};

export const expectSuccessResponse = (response: any, expectedData?: any) => {
  expect(response.body).toHaveProperty('success', true);
  if (expectedData) {
    expect(response.body).toHaveProperty('data');
    expect(response.body.data).toMatchObject(expectedData);
  }
};

export const expectErrorResponse = (response: any, expectedMessage?: string) => {
  expect(response.body).toHaveProperty('success', false);
  expect(response.body).toHaveProperty('error');
  if (expectedMessage) {
    expect(response.body.error).toContain(expectedMessage);
  }
};