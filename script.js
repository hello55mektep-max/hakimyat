// Klokni yangilash (topbardagi vaqt)
function updateTime(){
  const el = document.getElementById('current-time');
  if(!el) return;
  const d = new Date();
  const timeStr = d.toLocaleTimeString('uz-UZ', {hour: '2-digit', minute:'2-digit', second:'2-digit'});
  el.textContent = timeStr + " | " + d.toLocaleDateString('uz-UZ');
}
setInterval(updateTime, 1000);
updateTime();

// News data (shared between pages)
const newsData = [
  {
    id: 1,
    title: "Farg'ona shahrida aholining muammolarini hal etish bo'yicha navbatdagi sayyor qabul o'tkazildi",
    excerpt: "Sayyor qabullar natijalariga ko'ra bir qator ishlar belgilandi va murojaatlar qanoatlantirildi.",
    date: "2025-11-28 18:59",
    views: 167,
    img: "https://images.unsplash.com/photo-1601758123927-1a2a3f3b3a14?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder"
  },
  {
    id: 2,
    title: "Farg'ona shahrida havo mo'tadilligini saqlash va aholiga qulay sharoit yaratish maqsadida chora-tadbirlar",
    excerpt: "Ekologiya va aholining sog'ligi uchun belgilangan tadbirlar",
    date: "2025-11-28 08:15",
    views: 188,
    img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder"
  },
  {
    id: 3,
    title: "Farg'ona shahar hokimi Xitoyning Boao Electric Appliances kompaniyasi rahbari bilan uchrashdi",
    excerpt: "Xorijiy investorlar bilan deloviy hamkorlik",
    date: "2025-11-26 21:43",
    views: 254,
    img: "https://images.unsplash.com/photo-1541560052-2aee6a4b3c2c?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder"
  },
  {
    id: 4,
    title: "Mahalliy madaniyat va ijtimoiy tadbirlar: 'Besh bola' va 'Mustaqillik' mahallalarida tadbirlar",
    excerpt: "Mahalliy aholini birlashtirish va madaniy tadbir",
    date: "2025-11-26 21:40",
    views: 263,
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder"
  },
  {
    id: 5,
    title: "Delegatsiya Xitoy Xalq Respublikasi bilan aloqalarni kengaytirdi",
    excerpt: "Investitsiyalar va xorijiy aloqalar",
    date: "2025-11-25 19:39",
    views: 330,
    img: "https://images.unsplash.com/photo-1515165562835-cb0aa1a44c7e?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder"
  }
];

// Announcements data (for inline announcements section)
const announcementsData = [
  { id: 101, title: "O'zbekiston Respublikasi Prezidenti huzuridagi ijtimoiy himoya milliy agentligi va boshqa e'lon", date: "2024-04-16 11:15", views: 246 },
  { id: 102, title: "Tanlovda xorijiy oliy ta'lim muassasalari uchun e'lon", date: "2022-02-10 11:17", views: 462 },
  { id: 103, title: "Ishlarning qayta tiklanishi to'g'risida ma'lumot", date: "2018-06-04 11:14", views: 447 },
  { id: 104, title: "Maktabgacha ta'lim muassasalarida bo'sh o'rinlar haqida e'lon", date: "2023-08-05 08:27", views: 455 },
  { id: 105, title: "Jamoat fondi va ijtimoiy loyihalar haqida e'lon", date: "2024-08-21 07:07", views: 395 }
];

// Render news on home page
function renderNewsOnHome(){
  const container = document.getElementById('news-container');
  if(!container) return;
  
  // Show first 3 news items
  for(let i=0; i<Math.min(3, newsData.length); i++){
    const n = newsData[i];
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4';
    col.innerHTML = `
      <div class="news-card h-100">
        <div class="news-card-img position-relative overflow-hidden rounded-3">
          <img src="${n.img}" alt="${n.title}" class="w-100" style="height:200px;object-fit:cover;">
          <div class="news-date position-absolute top-0 start-0 m-2 px-2 py-1 bg-primary text-white rounded-2" style="font-size:0.85rem;">
            ${n.date.split(' ')[0]}
          </div>
        </div>
        <div class="news-card-content p-3">
          <div class="small text-muted mb-2"><i class="bi bi-eye"></i> ${n.views} ko'rishlar</div>
          <h5 class="fw-600 mb-2" style="line-height:1.3;">${n.title}</h5>
          <a href="news/news.html#${n.id}" class="text-primary small fw-semibold">Batafsil ↗</a>
        </div>
      </div>
    `;
    container.appendChild(col);
  }
}

// Render announcements (inline on home page)
function renderAnnouncements(){
  const container = document.getElementById('announcements');
  if(!container) return;

  announcementsData.forEach(n => {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4';
    col.innerHTML = `
      <div class="announcement-card p-3 h-100 rounded-2">
        <div class="announcement-body">
          <p class="mb-3 text-muted small">${n.title}</p>
        </div>
        <div class="d-flex justify-content-between align-items-center mt-3 text-muted small">
          <div>${n.date.split(' ')[0]}</div>
          <div><i class="bi bi-eye"></i> ${n.views}</div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function(){
  renderNewsOnHome();
  renderAnnouncements();
});

/*
  Fallback to reposition third-party chat widgets that are injected
  after page load. This watches the DOM and moves common chat elements
  (or any fixed-position element anchored to the right) to the left.
  It is defensive and should not interfere with normal elements.
*/
function moveChatWidgets(){
  const selectors = [
    '#tawkchat-minified',
    '#intercom-container',
    '.intercom-launcher',
    '.intercom-launcher-frame',
    '.crisp-client',
    '.crisp-chatbox',
    '.crisp-launcher',
    '.floating-chat',
    '.chat-widget',
    '.widget-launcher',
    '.livechat_container',
    '.botpress-widget',
    'df-messenger',
    '.wh-widget-wrapper'
  ];

  let moved = false;

  // Try known selectors first
  selectors.forEach(sel => {
    try{
      const els = document.querySelectorAll(sel);
      els.forEach(el => {
        if(!el) return;
        el.style.right = 'auto';
        el.style.left = '16px';
        el.style.transform = 'none';
        el.style.setProperty('z-index','2147483647','important');
        moved = true;
      });
    }catch(e){/* ignore invalid selectors */}
  });

  // Generic fallback: any fixed element that reports a non-auto right value
  const all = document.querySelectorAll('body *');
  all.forEach(el => {
    try{
      const cs = getComputedStyle(el);
      if(cs.position === 'fixed'){
        // check if element is anchored on the right (explicit or computed)
        const rightVal = cs.right || '';
        const leftVal = cs.left || '';
        if((rightVal && rightVal !== 'auto') && (!leftVal || leftVal === 'auto')){
          el.style.right = 'auto';
          el.style.left = '16px';
          el.style.transform = 'none';
          el.style.setProperty('z-index','2147483647','important');
          moved = true;
        }
      }
    }catch(e){/* ignore cross-origin or paint-only nodes */}
  });

  return moved;
}

// Run immediately (in case widget is already present) and then observe
try{
  // immediate attempt
  moveChatWidgets();

  // Observe DOM for late-injected widgets
  const observer = new MutationObserver((mutations)=>{
    if(moveChatWidgets()){
      // Optionally stop observing once we have moved something
      // observer.disconnect();
    }
  });

  observer.observe(document.documentElement || document.body, { childList: true, subtree: true });

  // Extra safety: run a few times over the first 6 seconds to catch scripts
  let tries = 0;
  const handle = setInterval(()=>{
    tries++;
    const ok = moveChatWidgets();
    if(ok || tries > 12){
      clearInterval(handle);
    }
  }, 500);
}catch(e){
  // don't break the page if anything fails
  console.warn('Chat widget reposition helper error', e);
}