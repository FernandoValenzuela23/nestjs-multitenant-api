import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from 'src/models/dtos/create-user-dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(user: CreateUserDto) {
    const hash = await bcrypt.hash(user.password, 10);
    // tenantId auto-injected by Prisma middleware
    return this.prisma.client.user.create({ data: { email: user.email, passwordHash: hash, tenantId: user.tenantId }});
  }

  async findByEmail(email: string) {
    return this.prisma.client.user.findFirst({ where: { email }});
  }
}
