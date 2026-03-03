const { sequelize } = require('../models');

describe('Server Entry Point', () => {
  afterAll(async () => {
    await sequelize.close();
  });

  test('should be able to connect to database', async () => {
    await expect(sequelize.authenticate()).resolves.not.toThrow();
  });

  test('should have correct environment variables', () => {
    expect(process.env.PORT).toBeDefined();
    expect(process.env.DB_NAME).toBeDefined();
    expect(process.env.JWT_SECRET).toBeDefined();
  });

  test('sequelize instance should be properly configured', () => {
    expect(sequelize).toBeDefined();
    expect(sequelize.config.database).toBe(process.env.DB_TEST_NAME || process.env.DB_NAME);
  });
});
