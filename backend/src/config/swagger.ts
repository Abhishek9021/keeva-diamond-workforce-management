import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Keeva Diamond Operations API',
      version: '1.0.0',
      description: 'Enterprise API for Diamond Manufacturing Operations & Workforce Management',
      contact: {
        name: 'Keeva Diamond Operations',
        email: 'admin@keeva.com',
      },
    },
    servers: [
      {
        url: '/api',
        description: 'API Server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Employee: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
            employeeId: { type: 'string', example: 'EMP001' },
            name: { type: 'string', example: 'Rajesh Kumar' },
            department: { type: 'string', example: 'Cutting' },
            joiningDate: { type: 'string', format: 'date', example: '2024-01-15' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        Diamond: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '507f1f77bcf86cd799439012' },
            diamondCode: { type: 'string', example: 'DIA001' },
            caratWeight: { type: 'number', example: 2.5 },
            status: { type: 'string', enum: ['Pending', 'In Progress', 'Completed'], example: 'Pending' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        WorkEntry: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            employeeId: { type: 'string' },
            diamondId: { type: 'string' },
            workType: { type: 'string', enum: ['Cutting', 'Polishing', 'Grading'] },
            quantity: { type: 'number', example: 100 },
            ratePerPiece: { type: 'number', example: 5 },
            salaryAmount: { type: 'number', example: 500 },
            date: { type: 'string', format: 'date' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        SalaryResponse: {
          type: 'object',
          properties: {
            employeeId: { type: 'string', example: 'EMP001' },
            employeeName: { type: 'string', example: 'Rajesh Kumar' },
            totalSalary: { type: 'number', example: 5000 },
            totalEntries: { type: 'number', example: 10 },
          },
        },
        DashboardStats: {
          type: 'object',
          properties: {
            totalEmployees: { type: 'number', example: 25 },
            totalDiamonds: { type: 'number', example: 150 },
            totalWorkEntries: { type: 'number', example: 500 },
            totalSalaryPaid: { type: 'number', example: 250000 },
          },
        },
        ApiSuccess: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            data: { type: 'object' },
          },
        },
        ApiError: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Resource not found' },
          },
        },
        PaginationMeta: {
          type: 'object',
          properties: {
            total: { type: 'number' },
            page: { type: 'number' },
            limit: { type: 'number' },
            totalPages: { type: 'number' },
            hasNextPage: { type: 'boolean' },
            hasPrevPage: { type: 'boolean' },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/routes/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
