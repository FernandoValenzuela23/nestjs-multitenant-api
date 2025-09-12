import { Injectable, Scope, Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { PrismaClient } from '@prisma/client';
import type { Request } from 'express';
import { tenantExtension } from './tenant.extension';

@Injectable({ scope: Scope.REQUEST })
export class PrismaService {
  // let TS infer the extended client type
  public readonly client;

  constructor(@Inject(REQUEST) private req: Request) {
    const tenantId = this.req['tenantId'] as string | undefined;
    const base = new PrismaClient();

    // apply extension in order to enforce tenantId filters
    // and auto-inject tenantId on create
    this.client = base.$extends(tenantExtension(tenantId));
  }

  async onModuleInit() {
  await this.client.$connect();
}

async onModuleDestroy() {
  await this.client.$disconnect();
}

}
