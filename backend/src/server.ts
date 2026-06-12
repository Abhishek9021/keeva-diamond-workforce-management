import app from './app';
import { connectDatabase } from './config/database';
import { env } from './config/env';
import { seedAdmin } from './utils/seed';

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();
    await seedAdmin();

    app.listen(env.PORT, () => {
      console.log(`
╔════════════════════════════════════════════════════╗
║  Keeva Diamond Operations API Server              ║
║  Environment: ${env.NODE_ENV.padEnd(36)}║
║  Port: ${String(env.PORT).padEnd(43)}║
║  API: http://localhost:${env.PORT}/api${' '.repeat(20)}║
║  Docs: http://localhost:${env.PORT}/api-docs${' '.repeat(15)}║
╚════════════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
