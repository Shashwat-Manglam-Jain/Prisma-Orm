import {
  Controller, Post, Get, Put, Delete,
  Body, Param, Query, UseGuards,
  Req
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';

@UseGuards(AuthGuard('jwt'))
@Controller('product')
export class ProductController {
  constructor(private service: ProductService) {}

@Post()
create(
  @Body() dto: CreateProductDto,
  @Req() req,
) {
  const userId = req.user.sub; 
  return this.service.create(dto, userId);
}


  @Get()
  findAll(@Query() query) {
    return this.service.findAll(query);
  }

  @Put(':id')
  update(@Param('id') id, @Body() body) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id) {
    return this.service.delete(id);
  }
}
