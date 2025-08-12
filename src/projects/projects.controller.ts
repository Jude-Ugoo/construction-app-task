import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project-dto';
import {
  ApiBearerAuth,
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { JwtGuard } from 'src/auth/guards';
import { GetUser, Roles } from 'src/auth/decorator';
import { UserRoles } from '@prisma/client';

@ApiTags('Projects')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('projects')
export class ProjectsController {
  constructor(private projectsService: ProjectsService) {}

  @ApiOperation({ summary: 'Create a new project' })
  @ApiResponse({ status: 201, description: 'Project successfully created' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Only homeowners can create projects',
  })
  @Post()
  create(
    @Body() data: CreateProjectDto,
    @GetUser('user_id') homeOwner_id: string,
    @GetUser('role') role: UserRoles,
  ) {
    const homeOwner = role === UserRoles.HOMEOWNER;

    if (!homeOwner) {
      throw new ForbiddenException(
        'You are not authorized to create a project',
      );
    }

    return this.projectsService.create(homeOwner_id, data);
  }

  @ApiOperation({ summary: 'Get project by ID' })
  @ApiResponse({
    status: 200,
    description: 'Project details retrieved successfully',
  })
  @ApiResponse({ status: 404, description: 'Project not found' })
  @ApiParam({ name: 'id', description: 'ID of the project to retrieve' })
  @Get(':id')
  findById(@Param('id') projectId: string) {
    return this.projectsService.findById(projectId);
  }

  @ApiOperation({ summary: 'Get all projects for the authenticated homeowner' })
  @ApiResponse({
    status: 200,
    description: 'List of projects retrieved successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Only homeowners can view their projects',
  })
  @Get()
  async findForOwner(
    @GetUser('user_id') user_id: string,
    @GetUser('role') role: UserRoles,
  ) {
    const isHomeOwner = role === UserRoles.HOMEOWNER;

    if (!isHomeOwner) {
      throw new ForbiddenException('You are not authorized to view projects');
    }

    return this.projectsService.findForOwner(user_id);
  }
}
