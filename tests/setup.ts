import 'dotenv/config';

process.env.NODE_ENV = 'test';
process.env.SECRET_TOKEN_KEY = 'test-secret-key-for-jwt-testing-123456789';
process.env.SECRET_REFRESHTOKEN_KEY = 'test-refresh-secret-key-for-jwt-testing-123456789';
process.env.DB_HOST = 'localhost';
process.env.DB_USER = 'test_user';
process.env.DB_PASS = 'test_pass';
process.env.DB_NAME = 'test_quiz_db';

jest.mock('../src/database', () => ({
  sequelize: {
    authenticate: jest.fn().mockResolvedValue(true),
    sync: jest.fn().mockResolvedValue(true),
    close: jest.fn().mockResolvedValue(true),
  }
}));

if (process.env.DEBUG !== 'true') {
  global.console = {
    ...console,
    log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  };
}

process.env.TZ = 'UTC';

jest.setTimeout(10000);