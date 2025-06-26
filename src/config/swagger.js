import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Cheese Family Shop API',
      version: '1.0.0',
      description: 'API documentation for RealWebShop project',
    },
    servers: [
      {
        url: 'http://localhost:3000',  // Thay đổi nếu cần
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
    },
  },
  apis: ['./src/routes/*.js'],  // Quét comment Swagger trong tất cả routes
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
