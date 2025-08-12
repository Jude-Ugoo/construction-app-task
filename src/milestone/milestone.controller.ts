import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { MilestoneService } from './milestone.service';
import { CreateMilestoneDto } from './dto/create-milestone-dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { JwtGuard } from 'src/auth/guards';
import { GetUser, Roles } from 'src/auth/decorator';
import { UserRoles } from '@prisma/client';

@UseGuards(JwtGuard)
@ApiBearerAuth()
@ApiTags('Milestones')
@Controller('milestone')
export class MilestoneController {
  constructor(private milestoneServive: MilestoneService) {}

  @ApiOperation({ summary: 'Create a new milestone for a project' })
  @ApiResponse({ status: 201, description: 'Milestone successfully created' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - User not authorized to create milestones',
  })
  @ApiResponse({ status: 404, description: 'Project not found' })
  @ApiParam({
    name: 'projectId',
    description: 'ID of the project to create milestone for',
  })
  @Post(':projectId')
  async create(
    @Param('projectId') projectId: string,
    @Body() data: CreateMilestoneDto,
    @GetUser('role') role: UserRoles,
  ) {
    const contractor = role === UserRoles.CONTRACTOR;
    const projectManager = role === UserRoles.PROJECT_MANAGER;

    if (!contractor && !projectManager) {
      throw new ForbiddenException(
        'You are not authorized to create a milestone',
      );
    }

    return this.milestoneServive.create(projectId, data);
  }

  @ApiOperation({ summary: 'List all milestones for a project' })
  @ApiResponse({
    status: 200,
    description: 'List of milestones retrieved successfully',
  })
  @ApiParam({
    name: 'projectId',
    description: 'ID of the project to list milestones for',
  })
  @Get(':projectId')
  async list(
    @Param('projectId') projectId: string,
    @GetUser('role') role: UserRoles,
  ) {
    return this.milestoneServive.listForProject(projectId);
  }
}
