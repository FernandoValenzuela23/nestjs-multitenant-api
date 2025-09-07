import { Injectable, } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from 'src/models/dtos/create-product-dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}
  findAll() { // tenant filter injected by Prisma middleware
    return this.prisma.product.findMany();
  }
  create( dto: CreateProductDto) {
    return this.prisma.product.create({ data: dto }); // tenantId added automatically
  }
}
