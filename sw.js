const CACHE_NAME = 'arv-clinical-app-v1';
const ASSETS_TO_CACHE = [
  'index.html',
  'manifest.json',
  'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4',
  'https://fonts.googleapis.com/css2?family=Sarabun:wght=300;400;600;700&family=IBM+Plex+Mono:wght=400;600;700&display=swap'
];

// ขั้นตอนติดตั้งระบบแอปและดึงชุดข้อมูลเก็บไว้ในเครื่อง (Install Event)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('กำลังบันทึกไฟล์แคชสำหรับใช้งานแบบ Offline...');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// ขั้นตอนการเรียกข้อมูลขึ้นมาใช้ (Fetch Event) ดึงไฟล์จากเครื่องแม้ไม่มีอินเทอร์เน็ต
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // คืนค่าไฟล์จาก Cache ถ้าเจอ หรือถ้าไม่เจอก็เรียกจากอินเทอร์เน็ตตามปกติ
      return cachedResponse || fetch(event.request);
    })
  );
});