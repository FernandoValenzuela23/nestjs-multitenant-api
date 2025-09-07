import {
  Controller,
  Post,
  Body,
  Get,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { TenantsService } from './tenants.service';
import { CreateTenantDto } from 'src/models/dtos/create-tenant-dto';
import type { Request } from 'express';

@Controller('tenants')
export class TenantsController {
  constructor(private svc: TenantsService) {}

  @Post()
  async create(@Req() req: Request, @Body() body: CreateTenantDto) {
      if (req["role"] === 'SUPERADMIN') {
        return this.svc.create(body);
      } else {
        throw new UnauthorizedException('Invalid role');        
      }
  }

  @Get()
  async list(@Body('user') user: any) {
    if (user.role !== 'SUPERADMIN') {
      throw new Error('Forbidden');
    }
    return this.svc.findAll();
  }
}
