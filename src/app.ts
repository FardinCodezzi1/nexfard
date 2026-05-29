import express from 'express';
import fs from 'fs';
import { ENV } from './config/environment';
import corsMiddleware from './middleware/cors';
import gatewayRoutes from './routes/gateway';
import { startDatabaseWatcher, activeRouters } from './services/databaseEngine';
import { NexLogger } from './services/logger';

const app = express();

if (!fs.existsSync(ENV.DB_DIR)) {
  fs.mkdirSync(ENV.DB_DIR);
}

app.use(express.json());
app.use(corsMiddleware);

app.use('/api', gatewayRoutes);

app.get('/', (req, res) => {
  res.json({
    engine: "NexFard Engine",
    status: "Active",
    monitoredRoutes: Object.keys(activeRouters).map(db => `/api/${db}`)
  });
});

app.listen(ENV.PORT, () => {
  NexLogger.banner(ENV.PORT);
  startDatabaseWatcher();
});