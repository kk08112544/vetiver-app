import { Controller, Get, Param } from '@nestjs/common';
import { TopicsService } from './topics.service';

@Controller('topics')
export class TopicsController {
  constructor(private readonly topics: TopicsService) {}

  @Get()
  findAll() {
    return this.topics.findAll();
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.topics.findOne(slug);
  }
}
