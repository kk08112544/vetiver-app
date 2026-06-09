import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ResponseTopicDto } from './dto/response.topic.dto';

@Injectable()
export class TopicsRepository {
  constructor(private readonly prisma: PrismaService) {}

// service
async findAllWithSectionCount(): Promise<ResponseTopicDto[]> {
  const topics = await this.prisma.topic.findMany({
    orderBy: { order: 'asc' },
    include: { _count: { select: { sections: true } } },
  });

  return topics.map(({ _count, ...rest }) => ({
    ...rest,
    sectionCount: _count.sections,
  }));
}
  findBySlugWithSections(slug: string) {
    return this.prisma.topic.findUnique({
      where: { slug },
      include: { sections: { orderBy: { order: 'asc' } } },
    });
  }
}