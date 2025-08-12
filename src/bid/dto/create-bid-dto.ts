import { IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBidDto {
  @ApiProperty({
    description: 'ID of the project to bid on',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsNotEmpty()
  projectId: string;

  @ApiProperty({
    description: 'Proposed price for the project',
    example: 1500.0,
  })
  @IsNumber()
  price: number;

  @ApiProperty({
    description: 'Estimated time to complete the project',
    example: '2 months',
  })
  @IsNotEmpty()
  estimatedDuration: string;
}
