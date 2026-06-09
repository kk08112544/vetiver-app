<template>
  <q-layout view="lHh Lpr lFf" class="grass-layout">
    <!-- ───────── Navbar ───────── -->
    <q-header elevated class="navbar">
      <q-toolbar class="navbar__bar">
        <!-- โลโก้ + ชื่อแอป (กดกลับหน้าแรก) -->
        <div
          class="navbar__brand"
          role="button"
          tabindex="0"
          @click="goHome"
          @keyup.enter="goHome"
        >
          <span class="navbar__leaf" aria-hidden="true">
            <span
              v-for="n in 5"
              :key="n"
              class="navbar__blade"
              :style="bladeStyle(n)"
            />
          </span>
          <span class="navbar__title">ระบบคลังความรู้เรื่องหญ้าแฝก</span>
        </div>

        <q-space />
      </q-toolbar>
    </q-header>

    <!-- ───────── เนื้อหา ───────── -->
    <q-page-container>
      <router-view v-slot="{ Component }">
        <transition name="screen" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </q-page-container>

    <!-- ───────── Footer ───────── -->
    <q-footer class="footer">
      <!-- แนวหญ้าขอบบนของ footer (signature ของหน้า) -->
      <div class="footer__grass" aria-hidden="true">
        <span
          v-for="n in 30"
          :key="n"
          class="footer__blade"
          :style="bladeStyle(n)"
        />
      </div>

      <div class="footer__body">
        <div class="footer__brand">
          <div class="footer__name">ระบบคลังความรู้เรื่องหญ้าแฝก</div>
          <p class="footer__tag">
            รวบรวมองค์ความรู้การปลูกและใช้ประโยชน์จากหญ้าแฝก
            เพื่อการอนุรักษ์ดินและน้ำอย่างยั่งยืน
          </p>
        </div>

        <div class="footer__contact">
          <div class="footer__heading">ติดต่อสอบถาม</div>
          <a
            class="footer__org"
            href="https://webapp.ldd.go.th/ICTWeb/index.php"
            target="_blank"
            rel="noopener noreferrer"
          >
            ศูนย์เทคโนโลยีสารสนเทศฯ กรมพัฒนาที่ดิน
          </a>
          <div class="footer__unit">กลุ่มฐานข้อมูลสารสนเทศ</div>
          <a class="footer__phone" href="tel:025625100,1328">
            <q-icon name="call" size="16px" />
            <span>02-562-5100 ต่อ 1328</span>
          </a>
        </div>
      </div>

      <div class="footer__bottom">
        <span>กรมพัฒนาที่ดิน ถนนพหลโยธิน แขวงลาดยาว เขตจตุจักร กรุงเทพฯ 10900
·
โทร. 1760 ต่อ 1275</span>
       
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const goHome = () => router.push({ name: 'home' });

const year = new Date().getFullYear();

// หน่วงการแกว่งของใบหญ้าให้ดูเป็นธรรมชาติ
const bladeStyle = (n) => ({
  animationDelay: `${(n % 5) * 0.18}s`,
  height: `${16 + (n % 4) * 4}px`,
});

// ───────── ระบบแจ้งเตือน ─────────
let seq = 0;
const notifications = ref([
  {
    id: ++seq,
    icon: 'water_drop',
    tone: 'light-blue',
    title: 'ถึงเวลารดน้ำ',
    body: 'ต้นหญ้าของคุณรอน้ำอยู่',
    time: 'เมื่อ 5 นาทีที่แล้ว',
    read: false,
  },
  {
    id: ++seq,
    icon: 'wb_sunny',
    tone: 'amber',
    title: 'แสงแดดกำลังดี',
    body: 'วันนี้เหมาะกับการนำต้นไม้ออกรับแดด',
    time: 'เมื่อ 1 ชั่วโมงที่แล้ว',
    read: false,
  },
  {
    id: ++seq,
    icon: 'eco',
    tone: 'green',
    title: 'ใบใหม่งอกแล้ว',
    body: 'ตรวจพบการเติบโต 2 ใบในสัปดาห์นี้',
    time: 'เมื่อวานนี้',
    read: true,
  },
]);

const unreadCount = computed(
  () => notifications.value.filter((n) => !n.read).length,
);

const markAllRead = () => {
  notifications.value.forEach((n) => {
    n.read = true;
  });
};

const dismiss = (id) => {
  notifications.value = notifications.value.filter((n) => n.id !== id);
};

const open = (item) => {
  item.read = true;
  // เปลี่ยนหน้าตามชนิดการแจ้งเตือนได้ที่นี่ เช่น:
  // router.push({ name: 'detail', params: { id: item.id } });
};

// ข้อความแจ้งเตือนระดับระบบ (เว้นว่างเพื่อไม่แสดงแบนเนอร์)
const systemBanner = ref(
  'ระบบจะปิดปรับปรุงชั่วคราว วันอาทิตย์นี้ เวลา 02:00–03:00 น.',
);
</script>

<style scoped>
/* พาเลตต์ธีมหญ้า — ปรับตรงนี้ที่เดียวก็เปลี่ยนทั้งหน้าได้ */
.grass-layout {
  --leaf-deep: #1f5c3a;
  --leaf: #2e8b57;
  --leaf-bright: #54bd78;
  --pot: #e5be5f;
  --cream: #f7f4ea;
  --ink: #14301f;
  --alert: #ff607d;
}

.layout-wrap {
  display: flex;
  justify-content: center;
}

/* ───────── Navbar ───────── */
.navbar {
  background: linear-gradient(135deg, var(--leaf-deep), var(--leaf));
  color: var(--cream);
}

.navbar__bar {
  min-height: 56px;
  gap: 8px;
}

.navbar__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 10px;
  transition: background 0.18s ease;
}
.navbar__brand:hover {
  background: rgba(255, 255, 255, 0.08);
}
.navbar__brand:focus-visible {
  outline: 2px solid var(--cream);
  outline-offset: 2px;
}

.navbar__title {
  font-weight: 600;
  letter-spacing: 0.3px;
}

/* โลโก้ใบหญ้าแกว่งเบาๆ — ใช้ bladeStyle() ตั้ง height/delay รายใบ */
.navbar__leaf {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 28px;
}
.navbar__blade {
  display: block;
  width: 3px;
  border-radius: 3px 3px 0 0;
  background: var(--leaf-bright);
  transform-origin: bottom center;
  animation: blade-sway 2.4s ease-in-out infinite;
}
@keyframes blade-sway {
  0%,
  100% {
    transform: rotate(-7deg);
  }
  50% {
    transform: rotate(7deg);
  }
}

/* badge นับจำนวนที่ยังไม่อ่าน */
.navbar__badge {
  background: var(--alert);
  color: #fff;
  font-weight: 700;
}

/* แบนเนอร์ระดับระบบ */
.navbar__banner {
  background: rgba(255, 96, 125, 0.16);
  color: var(--cream);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

/* ───────── เมนูแจ้งเตือน ───────── */
.notif {
  min-width: 300px;
  max-width: 340px;
}
.notif__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
}
.notif__heading {
  font-weight: 600;
}
.notif__list {
  max-height: 360px;
  overflow-y: auto;
}
.notif__item--unread {
  background: rgba(46, 139, 87, 0.08);
}
.notif__title {
  font-weight: 600;
}
.notif__time {
  opacity: 0.6;
}
.notif__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 28px 14px;
  color: #9aa39a;
}

/* ───────── Footer ───────── */
.footer {
  position: relative;
  background: var(--leaf-deep);
  color: var(--cream);
  padding: 30px 20px 16px;
}

/* แนวหญ้าขอบบน — งอกขึ้นจากพื้น footer */
.footer__grass {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 26px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 3px;
  overflow: hidden;
  transform: translateY(-100%);
  pointer-events: none;
}
.footer__blade {
  display: block;
  width: 3px;
  border-radius: 3px 3px 0 0;
  background: var(--leaf-bright);
  transform-origin: bottom center;
  animation: blade-sway 2.6s ease-in-out infinite;
  opacity: 0.9;
}

.footer__body {
  max-width: 920px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  gap: 20px 40px;
  align-items: flex-start;
  justify-content: space-between;
}
.footer__name {
  font-weight: 700;
  letter-spacing: 0.3px;
  margin-bottom: 6px;
}
.footer__tag {
  margin: 0;
  max-width: 420px;
  font-size: 13px;
  line-height: 1.6;
  color: rgba(247, 244, 234, 0.75);
}
.footer__contact {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.footer__heading {
  font-weight: 700;
  margin-bottom: 2px;
}
.footer__org {
  color: var(--cream);
  text-decoration: none;
  font-size: 14px;
  opacity: 0.9;
  transition: opacity 0.18s ease;
}
.footer__org:hover,
.footer__org:focus-visible {
  opacity: 1;
  text-decoration: underline;
}
.footer__unit {
  font-size: 13px;
  color: rgba(247, 244, 234, 0.75);
}
.footer__phone {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--cream);
  text-decoration: none;
  font-size: 14px;
  opacity: 0.9;
  transition: opacity 0.18s ease;
}
.footer__phone:hover,
.footer__phone:focus-visible {
  opacity: 1;
  text-decoration: underline;
}

.footer__bottom {
  max-width: 920px;
  margin: 18px auto 0;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  font-size: 12px;
  color: rgba(247, 244, 234, 0.7);
}
.footer__dot {
  opacity: 0.5;
}

/* ───────── จากโค้ดเดิมของคุณ ───────── */
.phone__screen :deep(.q-page) {
  min-height: auto;
}

.phone__footer {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 14px;
  background: var(--leaf-deep);
}

.phone__bottom {
  flex-shrink: 0;
}

.screen-enter-active,
.screen-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}
.screen-enter-from {
  opacity: 0;
  transform: translateX(14px);
}
.screen-leave-to {
  opacity: 0;
  transform: translateX(-14px);
}

@media (min-width: 600px) {
  .layout-wrap {
    padding: 28px 16px 48px;
  }
  .phone__bottom {
    margin-top: 28px;
    border-radius: 18px;
    overflow: hidden;
  }
}

@media (max-width: 599px) {
  .footer__body {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .navbar__blade,
  .footer__blade {
    animation: none;
  }
  .screen-enter-active,
  .screen-leave-active {
    transition: none;
  }
}
</style>