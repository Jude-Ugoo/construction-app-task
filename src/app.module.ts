import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import config from './config/config';
import { AuthModule } from './auth/auth.module';
import { ProjectsController } from './projects/projects.controller';
import { ProjectsService } from './projects/projects.service';
import { ProjectsModule } from './projects/projects.module';
import { BidModule } from './bid/bid.module';
import { MilestoneService } from './milestone/milestone.service';
import { MilestoneController } from './milestone/milestone.controller';
import { MilestoneModule } from './milestone/milestone.module';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
    }),
    PrismaModule,
    AuthModule,
    ProjectsModule,
    BidModule,
    MilestoneModule,
    UsersModule,
  ],
  controllers: [AppController, ProjectsController, MilestoneController],
  providers: [AppService, ProjectsService, MilestoneService],
})
export class AppModule {}
