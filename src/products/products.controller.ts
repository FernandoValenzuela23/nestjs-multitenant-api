import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { ProductsService } from './products.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateProductDto } from 'src/models/dtos/create-product-dto';

@Controller('products')
@UseGuards(AuthGuard('jwt')) // require JWT
export class ProductsController {
  constructor(private svc: ProductsService) {}

  @Get() getAll() { return this.svc.findAll(); }

  @Post() create(@Req() req, @Body() body: CreateProductDto) {
    console.log("tenantId: ", req["tenantId"]);
    if(!req["tenantId"]) return { error: 'tenant required' };

    body.tenantId = req["tenantId"];

    return this.svc.create(body);
  }
}
