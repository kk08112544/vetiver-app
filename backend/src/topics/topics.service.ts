import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TopicsRepository } from './topic.repositories';
import { ResponseTopicDto } from './dto/response.topic.dto';
@Injectable()
export class TopicsService {
  constructor(private readonly prisma: PrismaService,
    private readonly topicsRepositories:TopicsRepository
  ) {}

  /** รายการหัวข้อทั้งหมด สำหรับหน้าเมนูหลัก */
 // service — map ที่
 async findAll(): Promise<ResponseTopicDto[]> {
  return this.topicsRepositories.findAllWithSectionCount();
}


  /** เนื้อหาเต็มของหัวข้อเดียว (parse items จาก JSON ให้เป็น array) */
  async findOne(slug: string) {
    // const topic = await this.prisma.topic.findUnique({
    //   where: { slug },
    //   include: { sections: { orderBy: { order: 'asc' } } },
    // });
    const topic = await this.topicsRepositories.findBySlugWithSections(slug);

    if (!topic) {
      throw new NotFoundException(`ไม่พบหัวข้อ "${slug}"`);
    }

    return {
      ...topic,
      sections: topic.sections.map((s) => ({
        id: s.id,
        order: s.order,
        heading: s.heading,
        body: s.body,
        items: safeParse(s.items),
      })),
    };
  }
}

function safeParse(value: string): string[] {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
