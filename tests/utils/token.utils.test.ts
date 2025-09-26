import jwt from 'jsonwebtoken';
import {
  createToken,
  createRefreshToken,
  verifyToken,
  verifyRefreshToken,
  decodeToken,
  getTokenExpiry,
  isTokenExpired
} from '../../src/utils/token.utils';

jest.mock('jsonwebtoken');
const mockJwt = jwt as jest.Mocked<typeof jwt>;

describe('Token Utils', () => {
  const mockTokenData = {
    userId: 1,
    role: 'Student',
    email: 'test@example.com'
  };

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.SECRET_TOKEN_KEY = 'test-secret-key';
    process.env.SECRET_REFRESHTOKEN_KEY = 'test-refresh-secret-key';
  });

  describe('createToken', () => {
    it('should create an access token with correct parameters', () => {
      const expectedToken = 'mocked-access-token';
      mockJwt.sign = jest.fn().mockReturnValue(expectedToken);

      const result = createToken(mockTokenData);

      expect(mockJwt.sign).toHaveBeenCalledWith(
        mockTokenData,
        'test-secret-key',
        {
          expiresIn: '1h',
          algorithm: 'HS256'
        }
      );
      expect(result).toBe(expectedToken);
    });

    it('should use environment variable for secret key', () => {
      process.env.SECRET_TOKEN_KEY = 'custom-secret-key';
      mockJwt.sign = jest.fn().mockReturnValue('token');

      createToken(mockTokenData);

      expect(mockJwt.sign).toHaveBeenCalledWith(
        mockTokenData,
        'custom-secret-key',
        expect.any(Object)
      );
    });
  });

  describe('createRefreshToken', () => {
    it('should create a refresh token with correct parameters', () => {
      const expectedToken = 'mocked-refresh-token';
      mockJwt.sign = jest.fn().mockReturnValue(expectedToken);

      const result = createRefreshToken(mockTokenData);

      expect(mockJwt.sign).toHaveBeenCalledWith(
        mockTokenData,
        'test-refresh-secret-key',
        {
          expiresIn: '1D',
          algorithm: 'HS256'
        }
      );
      expect(result).toBe(expectedToken);
    });
  });

  describe('verifyToken', () => {
    it('should verify a valid token and return payload', () => {
      const token = 'valid-token';
      const expectedPayload = mockTokenData;

      mockJwt.verify = jest.fn().mockReturnValue(expectedPayload);

      const result = verifyToken(token);

      expect(mockJwt.verify).toHaveBeenCalledWith(
        token,
        'test-secret-key',
        { algorithms: ['HS256'] }
      );
      expect(result).toEqual(expectedPayload);
    });

    it('should return null for invalid token', () => {
      const token = 'invalid-token';

      mockJwt.verify = jest.fn().mockImplementation(() => {
        throw new Error('Invalid token');
      });

      const result = verifyToken(token);

      expect(result).toBeNull();
    });

    it('should return null for expired token', () => {
      const token = 'expired-token';

      mockJwt.verify = jest.fn().mockImplementation(() => {
        throw new jwt.TokenExpiredError('Token expired', new Date());
      });

      const result = verifyToken(token);

      expect(result).toBeNull();
    });
  });

  describe('verifyRefreshToken', () => {
    it('should verify a valid refresh token', () => {
      const token = 'valid-refresh-token';
      const expectedPayload = mockTokenData;

      mockJwt.verify = jest.fn().mockReturnValue(expectedPayload);

      const result = verifyRefreshToken(token);

      expect(mockJwt.verify).toHaveBeenCalledWith(
        token,
        'test-refresh-secret-key',
        { algorithms: ['HS256'] }
      );
      expect(result).toEqual(expectedPayload);
    });

    it('should return null for invalid refresh token', () => {
      const token = 'invalid-refresh-token';

      mockJwt.verify = jest.fn().mockImplementation(() => {
        throw new Error('Invalid token');
      });

      const result = verifyRefreshToken(token);

      expect(result).toBeNull();
    });
  });

  describe('decodeToken', () => {
    it('should decode a token without verification', () => {
      const token = 'some-token';
      const expectedPayload = { userId: 1, role: 'Student' };

      mockJwt.decode = jest.fn().mockReturnValue(expectedPayload);

      const result = decodeToken(token);

      expect(mockJwt.decode).toHaveBeenCalledWith(token);
      expect(result).toEqual(expectedPayload);
    });

    it('should return null if decoding fails', () => {
      const token = 'malformed-token';

      mockJwt.decode = jest.fn().mockImplementation(() => {
        throw new Error('Malformed token');
      });

      const result = decodeToken(token);

      expect(result).toBeNull();
    });
  });

  describe('getTokenExpiry', () => {
    it('should return expiry date from token', () => {
      const token = 'some-token';
      const exp = Math.floor(Date.now() / 1000) + 3600;
      const mockPayload = { userId: 1, exp };

      mockJwt.decode = jest.fn().mockReturnValue(mockPayload);

      const result = getTokenExpiry(token);

      expect(result).toEqual(new Date(exp * 1000));
    });

    it('should return null if token has no expiry', () => {
      const token = 'some-token';
      const mockPayload = { userId: 1 };

      mockJwt.decode = jest.fn().mockReturnValue(mockPayload);

      const result = getTokenExpiry(token);

      expect(result).toBeNull();
    });

    it('should return null if decoding fails', () => {
      const token = 'malformed-token';

      mockJwt.decode = jest.fn().mockImplementation(() => {
        throw new Error('Malformed token');
      });

      const result = getTokenExpiry(token);

      expect(result).toBeNull();
    });
  });

  describe('isTokenExpired', () => {
    it('should return false for non-expired token', () => {
      const token = 'some-token';
      const exp = Math.floor(Date.now() / 1000) + 3600;
      const mockPayload = { userId: 1, exp };

      mockJwt.decode = jest.fn().mockReturnValue(mockPayload);

      const result = isTokenExpired(token);

      expect(result).toBe(false);
    });

    it('should return true for expired token', () => {
      const token = 'some-token';
      const exp = Math.floor(Date.now() / 1000) - 3600;
      const mockPayload = { userId: 1, exp };

      mockJwt.decode = jest.fn().mockReturnValue(mockPayload);

      const result = isTokenExpired(token);

      expect(result).toBe(true);
    });

    it('should return true if expiry cannot be determined', () => {
      const token = 'malformed-token';

      mockJwt.decode = jest.fn().mockImplementation(() => {
        throw new Error('Malformed token');
      });

      const result = isTokenExpired(token);

      expect(result).toBe(true);
    });

    it('should return true for token without expiry', () => {
      const token = 'some-token';
      const mockPayload = { userId: 1 };

      mockJwt.decode = jest.fn().mockReturnValue(mockPayload);

      const result = isTokenExpired(token);

      expect(result).toBe(true);
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty token strings', () => {
      const result = verifyToken('');
      expect(result).toBeNull();
    });

    it('should handle null token input', () => {
      mockJwt.verify = jest.fn().mockImplementation(() => {
        throw new Error('Token required');
      });

      const result = verifyToken(null as any);
      expect(result).toBeNull();
    });

    it('should handle different JWT error types', () => {
      const token = 'some-token';

      mockJwt.verify = jest.fn().mockImplementation(() => {
        throw new jwt.JsonWebTokenError('Invalid signature');
      });
      expect(verifyToken(token)).toBeNull();

      mockJwt.verify = jest.fn().mockImplementation(() => {
        throw new jwt.NotBeforeError('Token not active', new Date());
      });
      expect(verifyToken(token)).toBeNull();
    });
  });
});