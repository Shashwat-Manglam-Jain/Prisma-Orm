import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

create(dto: CreateProductDto, userId: string) {
  return this.prisma.product.create({
    data: {
      name: dto.name,
      price: dto.price,
      user: {
        connect: { id: userId },
      },
    },
  });
}



  findAll(query) {
    return this.prisma.product.findMany({
      where: {
        name: query.name
          ? { contains: query.name, mode: 'insensitive' }
          : undefined,
        price: {
          gte: query.minPrice ? Number(query.minPrice) : undefined,
          lte: query.maxPrice ? Number(query.maxPrice) : undefined,
        },
      },
    });
  }

  update(id: string, data) {
    return this.prisma.product.update({
      where: { id },
      data,
    });
  }

  delete(id: string) {
    return this.prisma.product.delete({
      where: { id },
    });
  }
}
