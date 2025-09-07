import { Injectable, NestMiddleware } from "@nestjs/common";
import { Request, Response, NextFunction } from "express";
import * as jwt from 'jsonwebtoken'; // Install 'jsonwebtoken' package


@Injectable()
export class TenantMiddleware implements NestMiddleware {
    
  use(req: Request, res: Response, next: NextFunction) {
    /*
    Getting tenant from headers and injecting it into request
    */
    console.log("auth data: ", req.headers.authorization);
    const headerTenant = req.headers["x-tenant-id"] as string | undefined;
    if (headerTenant) {
        req["tenantId"] = headerTenant;
        return next();
    }

    // fallback: use first subdomain (example tenant.localhost) - bad idea!!
    /*
    const host = (req.headers.host || '').split(':')[0]; // e.g., tenant.localhost:3000
    const sub = host.split('.')[0];
    req["tenantId"] = sub || null;
    */

    /*
    Getting the user role by decoding my JWT token
    */
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next();
    }

    const token = authHeader.split(' ')[1];
    const decodedUser = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    console.log(decodedUser);
    if(decodedUser) {
      req["role"] = decodedUser['role'] || null;
    }

    next();
  }
}