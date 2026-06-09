// response.topic.dto.ts
export class ResponseTopicDto {
  id!: number;
  slug!: string;
  order!: number;
  title!: string;
  subtitle!: string | null;
  icon!: string;
  accent!: string;
  intro!: string | null;
  sectionCount!: number;   // ← แทน section block เดิม
  createdAt!: Date;
  updatedAt!: Date;
}