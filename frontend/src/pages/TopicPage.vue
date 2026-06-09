<template>
  <q-page class="topic">
    <!-- กำลังโหลด -->
    <div v-if="loading" class="column items-center q-gutter-sm q-py-xl">
      <q-spinner-grid color="primary" size="42px" />
      <div class="text-grey-7">กำลังโหลดเนื้อหา…</div>
    </div>

    <q-banner v-else-if="error" class="bg-red-1 text-red-9 q-ma-md rounded-borders">
      โหลดเนื้อหาไม่ได้
      <template #action>
        <q-btn flat color="red-9" label="ลองใหม่" @click="load" />
        <q-btn flat color="red-9" label="หน้าหลัก" @click="goHome" />
      </template>
    </q-banner>

    <template v-else-if="topic">
      <!-- แถบหัวข้อ สีประจำหัวข้อ -->
      <header class="topic__head" :style="{ background: topic.accent }">
        <q-btn
          flat round dense color="white" icon="arrow_back"
          aria-label="ย้อนกลับ" @click="goHome"
        />
        <div class="topic__titles">
          <div class="font-display topic__title">
            <q-icon :name="topic.icon" size="22px" class="q-mr-xs" />
            {{ topic.title }}
          </div>
          <div class="topic__subtitle">{{ topic.subtitle }}</div>
        </div>
      </header>

      <div class="topic__body q-pa-md">
        <p v-if="topic.intro" class="topic__intro">{{ topic.intro }}</p>

        <div class="column q-gutter-md">
          <article
            v-for="s in topic.sections"
            :key="s.id"
            class="section-card"
            :style="{ borderColor: tint(topic.accent) }"
          >
            <h2 class="section-card__heading" :style="{ color: topic.accent }">
              {{ s.heading }}
            </h2>
            <p v-if="s.body" class="q-mb-none">{{ s.body }}</p>
            <ul v-if="s.items.length">
              <li v-for="(item, i) in s.items" :key="i">{{ item }}</li>
            </ul>
          </article>
        </div>
      </div>
    </template>
  </q-page>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { fetchTopic } from 'src/services/topics';

const props = defineProps({ slug: { type: String, required: true } });
const router = useRouter();

const topic = ref(null);
const loading = ref(true);
const error = ref(false);

async function load() {
  loading.value = true;
  error.value = false;
  try {
    topic.value = await fetchTopic(props.slug);
  } catch (e) {
    error.value = true;
  } finally {
    loading.value = false;
  }
}

const goHome = () => router.push({ name: 'home' });

// เปลี่ยน slug แล้วโหลดใหม่ (เผื่อ navigate ระหว่างหัวข้อ)
watch(() => props.slug, load);
onMounted(load);

// ผสมสีให้จางลงสำหรับเส้นขอบการ์ด
function tint(hex) {
  return hex + '66';
}
</script>

<style scoped>
.topic__head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 26px 14px 16px;
  color: #fff;
}
.topic__title {
  font-size: 22px;
  font-weight: 700;
  line-height: 1.1;
}
.topic__subtitle {
  font-size: 13px;
  opacity: 0.9;
}
.topic__intro {
  background: var(--paper-deep);
  border-radius: 14px;
  padding: 12px 14px;
  margin-bottom: 16px;
  color: var(--ink);
}

/* เดสก์ท็อป: จำกัดความกว้างการอ่านให้สบายตา + หัวข้อเป็นการ์ดมน */
@media (min-width: 600px) {
  .topic {
    max-width: 760px;
    margin-inline: auto;
  }
  .topic__head {
    border-radius: 18px;
    margin-top: 4px;
  }
}
</style>
