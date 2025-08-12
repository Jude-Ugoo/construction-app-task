import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({
    description: 'Title of the project',
    example: 'Kitchen Renovation',
  })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Detailed description of the project',
    required: false,
    example: 'Complete kitchen renovation including cabinets and countertops',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Location where the project will be executed',
    required: false,
    example: 'New York, NY',
  })
  @IsOptional()
  @IsString()
  location?: string;
}
