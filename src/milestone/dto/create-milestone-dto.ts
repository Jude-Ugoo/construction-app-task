import { IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMilestoneDto {
  @ApiProperty({
    description: 'The title of the milestone',
    example: 'Phase 1',
  })
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'Optional description of the milestone',
    required: false,
    example: 'Initial planning phase',
  })
  @IsOptional()
  description?: string;
}
