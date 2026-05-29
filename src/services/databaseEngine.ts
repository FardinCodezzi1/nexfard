import fs from 'fs';
import path from 'path';
import jsonServer from 'json-server';
import chokidar from 'chokidar';
import { ENV } from '../config/environment';
import { NexLogger } from './logger';

export const activeRouters: Record<string, any> = {};

export function initializeRouterInstance(entityName: string): any | null {
  const filePath = path.join(ENV.DB_DIR, `${entityName}.json`);
  if (!fs.existsSync(filePath)) return null;

  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const parsedData = JSON.parse(fileContent);

    if (Array.isArray(parsedData)) {
      NexLogger.error(`"${entityName}.json" must be structured as a top-level Object, not an Array.`);
      return null;
    }

    const router = jsonServer.router(filePath);
    activeRouters[entityName] = router;
    
    NexLogger.hotReload(entityName);
    return router;
  } catch (error: any) {
    NexLogger.error(`Failed loading database "${entityName}.json": ${error.message}`);
    return null;
  }
}

export function startDatabaseWatcher(): void {
  chokidar.watch(ENV.DB_DIR).on('change', (filePath) => {
    if (filePath.endsWith('.json')) {
      const entityName = path.basename(filePath, '.json');
      initializeRouterInstance(entityName);
    }
  });
}