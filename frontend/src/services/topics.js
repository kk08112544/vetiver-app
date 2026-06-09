import { api } from 'boot/axios';

// เรียกหัวข้อทั้งหมด (หน้าเมนูหลัก)
export async function fetchTopics() {
  const { data } = await api.get('/topics');
  return data;
}

// เรียกเนื้อหาเต็มของหัวข้อเดียว
export async function fetchTopic(slug) {
  const { data } = await api.get(`/topics/${slug}`);
  return data;
}
