import { DocumentBuilder } from '@nestjs/swagger';

export const swaggerConfig = new DocumentBuilder()
  .setTitle('Work Task API')
  .setDescription('API documentation for Work Task application')
  .setVersion('1.0')
  .build();
