import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBidDto } from './dto/create-bid-dto';

@Injectable()
export class BidService {
  constructor(private prisma: PrismaService) {}

  async create(
    contractorId: string,
    data: CreateBidDto
  ) {
    const project = await this.prisma.project.findUnique({
      where: { project_id: data.projectId },
    });
    if (!project) throw new NotFoundException('Project not found');
    
    return this.prisma.bid.create({
      data: {
        price: data.price,
        estimatedDuration: data.estimatedDuration,
        projectId: data.projectId,
        contractorId,
      },
    });
  }

  async findByProject(projectId: string) {
    return this.prisma.bid.findMany({ where: { projectId } });
  }
}
