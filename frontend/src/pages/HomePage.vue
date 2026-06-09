<template>
  <q-page class="home q-pa-md">
    <header class="home__head text-center q-mb-md">
      <h1 class="font-brand home__title">หญ้าแฝก</h1>
    
    </header>

    <!-- กำลังโหลด -->
    <div v-if="loading" class="column items-center q-gutter-sm q-py-xl">
      <q-spinner-grid color="primary" size="42px" />
      <div class="text-grey-7">กำลังโหลดเมนู…</div>
    </div>

    <!-- โหลดไม่ได้ -->
    <q-banner v-else-if="error" class="bg-red-1 text-red-9 rounded-borders">
      เปิดเมนูไม่ได้ — ตรวจสอบว่าเปิดเซิร์ฟเวอร์ API แล้ว (http://localhost:3000)
      <template #action>
        <q-btn flat color="red-9" label="ลองใหม่" @click="load" />
      </template>
    </q-banner>

    <!-- กริดเมนู -->
    <div v-else class="home__grid">
      <button
        v-for="t in topics"
        :key="t.slug"
        class="tile"
        :style="{ borderColor: t.accent }"
        @click="open(t.slug)"
      >
        <span class="tile__icon" :style="{ background: t.accent }">
          <q-icon :name="t.icon" />
        </span>
        <span class="tile__label">{{ t.title }}</span>
        <span class="text-caption text-grey-6">{{ t.subtitle }}</span>
      </button>
    </div>

    <p class="text-center text-caption text-grey-6 q-mt-lg">
      แตะหัวข้อเพื่อเปิดอ่าน • ปุ่ม
      <q-icon name="home" size="14px" /> ด้านล่าง = กลับหน้าหลัก
    </p>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { fetchTopics } from 'src/services/topics';

const router = useRouter();
const topics = ref([]);
const loading = ref(true);
const error = ref(false);

async function load() {
  loading.value = true;
  error.value = false;
  try {
    topics.value = await fetchTopics();
  } catch (e) {
    error.value = true;
  } finally {
    loading.value = false;
  }
}

const open = (slug) => router.push({ name: 'topic', params: { slug } });

onMounted(load);
</script>

<style scoped>
.home {
  max-width: 880px;
  margin-inline: auto;
}

.home__title {
  font-size: 44px;
  line-height: 1;
  margin: 6px 0 0;
  color: var(--leaf-deep);
  text-shadow: 2px 2px 0 rgba(92, 150, 69, 0.18);
}
.home__group {
  font-size: 20px;
  margin: 2px 0 0;
  color: var(--soil);
}

/* มือถือ: 2 คอลัมน์ */
.home__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  max-width: 480px;
  margin-inline: auto;
}

/* เดสก์ท็อป/แท็บเล็ต: 3 คอลัมน์ กว้างขึ้น ฟอนต์ใหญ่ขึ้น */
@media (min-width: 600px) {
  .home__title {
    font-size: 56px;
  }
  .home__group {
    font-size: 24px;
  }
  .home__grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
    max-width: 820px;
  }
}
</style>
