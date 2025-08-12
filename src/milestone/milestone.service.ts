import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateMilestoneDto } from './dto/create-milestone-dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@Injectable()
@ApiTags('Milestones')
export class MilestoneService {
  constructor(private prisma: PrismaService) {}

  @ApiOperation({ summary: 'Create a new milestone for a project' })
  @ApiResponse({ status: 201, description: 'Milestone successfully created' })
  @ApiResponse({ status: 404, description: 'Project not found' })
  async create(projectId: string, data: CreateMilestoneDto) {
    const project = await this.prisma.project.findUnique({
      where: { project_id: projectId },
    });
    if (!project) throw new NotFoundException('Project not found');

    return this.prisma.milestone.create({
      data: { ...data, projectId },
    });
  }

  @ApiOperation({ summary: 'List all milestones for a project' })
  @ApiResponse({
    status: 200,
    description: 'List of milestones retrieved successfully',
  })
  async listForProject(projectId: string) {
    return this.prisma.milestone.findMany({ where: { projectId } });
  }
}
