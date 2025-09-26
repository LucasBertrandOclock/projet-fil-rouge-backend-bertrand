import { Request, Response, NextFunction } from 'express';
import {
  bodySanitizer,
  paramsSanitizer,
  querySanitizer,
  fullSanitizer
} from '../../src/middlewares/sanitizer.middleware';

jest.mock('sanitize-html');
import sanitizeHtml from 'sanitize-html';
const mockSanitizeHtml = sanitizeHtml as jest.MockedFunction<typeof sanitizeHtml>;

describe('Sanitizer Middleware', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    req = {
      body: {},
      params: {},
      query: {}
    };
    res = {};
    next = jest.fn();
    jest.clearAllMocks();

    mockSanitizeHtml.mockImplementation((input: string) => {
      return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    });
  });

  describe('bodySanitizer', () => {
    it('should sanitize string values in request body', () => {
      req.body = {
        name: 'John <script>alert("xss")</script> Doe',
        email: 'john@test.com',
        age: 25,
        active: true
      };

      mockSanitizeHtml.mockReturnValueOnce('John  Doe');

      bodySanitizer(req as Request, res as Response, next);

      expect(mockSanitizeHtml).toHaveBeenCalledWith('John <script>alert("xss")</script> Doe', {
        allowedTags: []
      });
      expect(req.body.name).toBe('John  Doe');
      expect(req.body.email).toBe('john@test.com');
      expect(req.body.age).toBe(25);
      expect(req.body.active).toBe(true);
      expect(next).toHaveBeenCalled();
    });

    it('should handle empty body', () => {
      req.body = {};

      bodySanitizer(req as Request, res as Response, next);

      expect(mockSanitizeHtml).not.toHaveBeenCalled();
      expect(next).toHaveBeenCalled();
    });

    it('should handle body with no string values', () => {
      req.body = {
        age: 25,
        active: true,
        scores: [10, 20, 30],
        metadata: { count: 5 }
      };

      bodySanitizer(req as Request, res as Response, next);

      expect(mockSanitizeHtml).not.toHaveBeenCalled();
      expect(req.body.age).toBe(25);
      expect(req.body.active).toBe(true);
      expect(next).toHaveBeenCalled();
    });

    it('should sanitize multiple string fields', () => {
      req.body = {
        title: '<script>evil()</script>Title',
        description: '<img src=x onerror=alert("xss")>Description',
        category: 'Normal Category'
      };

      mockSanitizeHtml
        .mockReturnValueOnce('Title')
        .mockReturnValueOnce('Description')
        .mockReturnValueOnce('Normal Category');

      bodySanitizer(req as Request, res as Response, next);

      expect(mockSanitizeHtml).toHaveBeenCalledTimes(3);
      expect(req.body.title).toBe('Title');
      expect(req.body.description).toBe('Description');
      expect(req.body.category).toBe('Normal Category');
      expect(next).toHaveBeenCalled();
    });
  });

  describe('paramsSanitizer', () => {
    it('should sanitize string values in request params', () => {
      req.params = {
        id: '123',
        name: 'John <script>alert("xss")</script>',
        category: 'test'
      };

      mockSanitizeHtml
        .mockReturnValueOnce('123')
        .mockReturnValueOnce('John ')
        .mockReturnValueOnce('test');

      paramsSanitizer(req as Request, res as Response, next);

      expect(mockSanitizeHtml).toHaveBeenCalledTimes(3);
      expect(mockSanitizeHtml).toHaveBeenCalledWith('John <script>alert("xss")</script>', {
        allowedTags: []
      });
      expect(req.params.name).toBe('John ');
      expect(next).toHaveBeenCalled();
    });

    it('should handle empty params', () => {
      req.params = {};

      paramsSanitizer(req as Request, res as Response, next);

      expect(mockSanitizeHtml).not.toHaveBeenCalled();
      expect(next).toHaveBeenCalled();
    });
  });

  describe('querySanitizer', () => {
    it('should sanitize string values in query parameters', () => {
      req.query = {
        search: '<script>alert("xss")</script>search term',
        page: '1',
        filter: 'category'
      };

      mockSanitizeHtml
        .mockReturnValueOnce('search term')
        .mockReturnValueOnce('1')
        .mockReturnValueOnce('category');

      querySanitizer(req as Request, res as Response, next);

      expect(mockSanitizeHtml).toHaveBeenCalledTimes(3);
      expect(mockSanitizeHtml).toHaveBeenCalledWith('<script>alert("xss")</script>search term', {
        allowedTags: []
      });
      expect(req.query.search).toBe('search term');
      expect(next).toHaveBeenCalled();
    });

    it('should handle query with array values', () => {
      req.query = {
        tags: ['tag1', 'tag2'],
        search: 'test'
      };

      mockSanitizeHtml.mockReturnValueOnce('test');

      querySanitizer(req as Request, res as Response, next);

      expect(mockSanitizeHtml).toHaveBeenCalledTimes(1);
      expect(mockSanitizeHtml).toHaveBeenCalledWith('test', { allowedTags: [] });
      expect(req.query.tags).toEqual(['tag1', 'tag2']);
      expect(req.query.search).toBe('test');
      expect(next).toHaveBeenCalled();
    });
  });

  describe('fullSanitizer', () => {
    it('should sanitize body, params, and query', () => {
      req.body = {
        title: '<script>alert("body")</script>Body Title'
      };
      req.params = {
        id: '<script>alert("params")</script>123'
      };
      req.query = {
        search: '<script>alert("query")</script>Query Term'
      };

      mockSanitizeHtml
        .mockReturnValueOnce('Body Title')
        .mockReturnValueOnce('123')
        .mockReturnValueOnce('Query Term');

      fullSanitizer(req as Request, res as Response, next);

      expect(mockSanitizeHtml).toHaveBeenCalledTimes(3);
      expect(req.body.title).toBe('Body Title');
      expect(req.params.id).toBe('123');
      expect(req.query.search).toBe('Query Term');
      expect(next).toHaveBeenCalled();
    });

    it('should handle mixed content types', () => {
      req.body = {
        title: '<script>evil()</script>Title',
        count: 42,
        active: false,
        tags: ['tag1', 'tag2'],
        metadata: { nested: 'value' }
      };

      mockSanitizeHtml.mockReturnValueOnce('Title');

      fullSanitizer(req as Request, res as Response, next);

      expect(mockSanitizeHtml).toHaveBeenCalledTimes(1);
      expect(req.body.title).toBe('Title');
      expect(req.body.count).toBe(42);
      expect(req.body.active).toBe(false);
      expect(req.body.tags).toEqual(['tag1', 'tag2']);
      expect(req.body.metadata).toEqual({ nested: 'value' });
      expect(next).toHaveBeenCalled();
    });
  });

  describe('Security Tests', () => {
    const maliciousInputs = [
      '<script>alert("XSS")</script>',
      '<img src=x onerror=alert("XSS")>',
      '<iframe src="javascript:alert(\'XSS\')"></iframe>',
      '<div onclick="alert(\'XSS\')">Click me</div>',
      '<style>body{background:url("javascript:alert(\'XSS\')")}</style>',
      'javascript:alert("XSS")',
      '<svg onload=alert("XSS")>',
      '<object data="data:text/html;base64,PHNjcmlwdD5hbGVydCgnWFNTJyk8L3NjcmlwdD4=">',
      '<meta http-equiv="refresh" content="0;url=javascript:alert(\'XSS\')">'
    ];

    maliciousInputs.forEach((input, index) => {
      it(`should sanitize malicious input #${index + 1}`, () => {
        req.body = { content: input };

        mockSanitizeHtml.mockReturnValueOnce('');

        bodySanitizer(req as Request, res as Response, next);

        expect(mockSanitizeHtml).toHaveBeenCalledWith(input, { allowedTags: [] });
        expect(req.body.content).toBe('');
        expect(next).toHaveBeenCalled();
      });
    });

    it('should preserve safe content', () => {
      const safeInputs = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        message: 'This is a normal message with punctuation!',
        url: 'https://example.com/path?param=value'
      };

      req.body = { ...safeInputs };

      mockSanitizeHtml
        .mockReturnValueOnce('John Doe')
        .mockReturnValueOnce('john.doe@example.com')
        .mockReturnValueOnce('This is a normal message with punctuation!')
        .mockReturnValueOnce('https://example.com/path?param=value');

      bodySanitizer(req as Request, res as Response, next);

      expect(req.body).toEqual(safeInputs);
      expect(next).toHaveBeenCalled();
    });

    it('should handle edge cases', () => {
      req.body = {
        empty: '',
        whitespace: '   ',
        null_value: null,
        undefined_value: undefined,
        zero: 0,
        false_value: false
      };

      mockSanitizeHtml
        .mockReturnValueOnce('')
        .mockReturnValueOnce('   ');

      bodySanitizer(req as Request, res as Response, next);

      expect(mockSanitizeHtml).toHaveBeenCalledTimes(2);
      expect(req.body.empty).toBe('');
      expect(req.body.whitespace).toBe('   ');
      expect(req.body.null_value).toBeNull();
      expect(req.body.undefined_value).toBeUndefined();
      expect(req.body.zero).toBe(0);
      expect(req.body.false_value).toBe(false);
      expect(next).toHaveBeenCalled();
    });
  });
});