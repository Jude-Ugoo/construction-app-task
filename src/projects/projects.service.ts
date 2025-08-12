import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project-dto';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  async create(homeownerId: string, data: CreateProjectDto) {
    return this.prisma.project.create({ data: { ...data, homeownerId } });
  }

  async findById(projectId: string) {
    const project = await this.prisma.project.findUnique({
      where: { project_id: projectId },
      include: { bids: true, milestones: true },
    });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async findForOwner(homeownerId: string) {
    return this.prisma.project.findMany({
      where: { homeownerId: homeownerId },
      include: { bids: true, milestones: true },
    });
  }
}
