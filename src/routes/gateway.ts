import { Router, Request, Response, NextFunction } from 'express';
import { activeRouters, initializeRouterInstance } from '../services/databaseEngine';
import { NexLogger } from '../services/logger';

const router = Router();

router.use('/:entity', (req: Request, res: Response, next: NextFunction) => {
  const entity = req.params.entity;

  if (!activeRouters[entity]) {
    const loaded = initializeRouterInstance(entity);
    if (!loaded) {
      NexLogger.http(req.method, req.originalUrl, 404);
      return res.status(404).json({
        error: `NexFard Profile '${entity}.json' does not exist.`
      });
    }
  }

  const originalUrl = req.originalUrl;
  const apiRoutePrefix = `/api/${entity}`;
  let targetSubPath = originalUrl.substring(apiRoutePrefix.length);
  
  if (!targetSubPath.startsWith('/')) {
    targetSubPath = '/' + targetSubPath;
  }

  res.on('finish', () => {
    NexLogger.http(req.method, originalUrl, res.statusCode);
  });

  req.url = targetSubPath;
  activeRouters[entity](req, res, next);
});

export default router;