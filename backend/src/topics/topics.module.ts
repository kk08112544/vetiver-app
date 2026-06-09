import { Module } from '@nestjs/common';
import { TopicsController } from './topics.controller';
import { TopicsService } from './topics.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { TopicsRepository } from './topic.repositories';

@Module({
  controllers: [TopicsController],
  providers: [TopicsService, PrismaService,TopicsRepository ]
})
export class TopicsModule {}
