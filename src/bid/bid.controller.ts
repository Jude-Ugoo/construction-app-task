import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { BidService } from './bid.service';
import { JwtGuard } from 'src/auth/guards';
import { CreateBidDto } from './dto/create-bid-dto';
import { GetUser } from 'src/auth/decorator';
import { UserRoles } from '@prisma/client';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';

@UseGuards(JwtGuard)
@ApiBearerAuth()
@ApiTags('Bids')
@Controller('bids')
export class BidController {
  constructor(private bidService: BidService) {}

  @ApiOperation({ summary: 'Create a new bid for a project' })
  @ApiResponse({ status: 201, description: 'Bid successfully created' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Only contractors can create bids',
  })
  @Post()
  async create(
    @Body() data: CreateBidDto,
    @GetUser('role') role: UserRoles,
    @GetUser('user_id') contractor_id: string,
  ) {
    const contractor = role === UserRoles.CONTRACTOR;

    if (!contractor) {
      throw new ForbiddenException('You are not authorized to create a bid');
    }

    return this.bidService.create(contractor_id, data);
  }

  @ApiOperation({ summary: 'Get all bids for a specific project' })
  @ApiResponse({
    status: 200,
    description: 'List of bids retrieved successfully',
  })
  @ApiParam({
    name: 'projectId',
    description: 'ID of the project to get bids for',
  })
  @Get('project/:projectId')
  async forProject(@Param('projectId') projectId: string) {
    return this.bidService.findByProject(projectId);
  }
}
