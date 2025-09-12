import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTenantDto } from 'src/models/dtos/create-tenant-dto';

@Injectable()
export class TenantsService {
  constructor(private prisma: PrismaService) {}

  create(createTenantDto: CreateTenantDto) {
    return this.prisma.client.tenant.create({ data: createTenantDto });
  }

  findAll() {
    return this.prisma.client.tenant.findMany();
  }
}