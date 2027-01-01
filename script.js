/* ==========================================================================
   Khu Vườn Sinh Nhật Con Sâu Xanh Lá — Interactive Celebration Engine
   Dành riêng cho Nguyễn Thị Khánh Linh (21/01/2008)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATA: Gallery Photos, Mascot Speech Lines & Lucky Leaf Fortunes
     ------------------------------------------------------------------------ */
  const GALLERY_ITEMS = [
    {
      src: 'assets/images/photo-cake.jpg',
      alt: 'Nguyễn Thị Khánh Linh cầm bánh kem Chúc mừng sinh nhật Con Sâu xanh lá',
      caption: '🎂 Chiếc bánh ngọt ngào cho Con Sâu Xanh Lá đáng yêu nhất — 21/01/2008 💚'
    },
    {
      src: 'assets/images/photo-aodai.jpg',
      alt: 'Khánh Linh duyên dáng trong tà áo dài vàng dưới nắng chiều',
      caption: '✨ Nắng vàng cũng phải nhường độ rạng rỡ cho nàng áo dài Khánh Linh!'
    },
    {
      src: 'assets/images/photo-park.jpg',
      alt: 'Khánh Linh tạo dáng nhí nhảnh ở công viên xanh mát',
      caption: '🌿 Lúc nào cũng nhí nhảnh, hay nói hay cười và tràn đầy năng lượng tích cực!'
    },
    {
      src: 'assets/images/photo-selfie-1.jpg',
      alt: 'Ảnh chân dung xinh xắn dịu dàng của Khánh Linh',
      caption: '💖 Visual tuổi 19 rực rỡ — chúc Linh ngày càng xinh đẹp lung linh!'
    },
    {
      src: 'assets/images/photo-selfie-2.jpg',
      alt: 'Khánh Linh chống cằm mỉm cười thật đáng yêu',
      caption: '🌸 Chỉ cần Linh mỉm cười là cả khu vườn xanh lá sáng bừng lên luôn!'
    }
  ];

  const MASCOT_QUOTES = [
    'Chúc mừng sinh nhật Khánh Linh 21/01! Cười thêm cái nữa đi nào 😆🌿',
    'Hôm nay Con Sâu Xanh Lá là công chúa xinh nhất hệ mặt trời luôn! ✨👑',
    'Chúc tuổi mới tiền về như lá xanh, nổ "ting ting" mỏi tay nha! 💰🍀',
    'Hay nói hay cười thế mới siêu đáng yêu chớ! Cứ líu lo mãi nhé Linh 💬💚',
    'Muộn phiền ơi bay đi hết nha, ở đây chỉ nhận niềm vui thôi! 🍃🌈',
    'Bánh kem dâu tây, nến sáng lung linh — nhớ thổi nến ước điều ước nha! 🎂🕯️',
    'Tuổi 19 siêu giàu, siêu xinh, siêu hạnh phúc đang chờ Linh phía trước! 🚀✨'
  ];

  const LUCKY_FORTUNES = [
    {
      badge: '💰 Quẻ Siêu Giàu #01',
      emoji: '💸🍀',
      headline: 'Tài Khoản Nổ "Ting Ting" Liên Tục!',
      body: 'Tuổi mới ví Linh lúc nào cũng dày cộm, mua trà sữa topping đầy ly hay chốt đơn váy xinh đều chẳng cần nhìn giá!'
    },
    {
      badge: '🌸 Quẻ Nhan Sắc #02',
      emoji: '✨👑',
      headline: 'Xinh Đẹp Bất Chấp Mọi Cam Thường!',
      body: 'Đi đâu cũng có ánh sáng dịu dàng chiếu theo — chụp vội 1 tấm thôi cũng thành ảnh đại diện nghìn tim!'
    },
    {
      badge: '😄 Quẻ Hay Nói Hay Cười #03',
      emoji: '💬🌈',
      headline: 'Cười Một Cái Là Hết Sạch Âu Lo!',
      body: 'Vũ trụ chấm 100/10 cho nguồn năng lượng tích cực của Linh. Cứ vui vẻ, hoạt bát và kể thật nhiều chuyện hay nhé!'
    },
    {
      badge: '🍃 Quẻ An Yên #04',
      emoji: '🌿☁️',
      headline: 'Miễn Nhiễm Với Mọi Muộn Phiền!',
      body: 'Chuyện không vui vừa mon men tới cửa đã bị chú Con Sâu Xanh Lá đuổi thẳng cổ. Năm nay chỉ có bình yên ở lại!'
    },
    {
      badge: '💖 Quẻ Hạnh Phúc #05',
      emoji: '🎁💚',
      headline: 'Bất Ngờ Ngọt Ngào Gõ Cửa Mỗi Tuần!',
      body: 'Xung quanh Linh toàn những người chân thành, chiều chuộng và thương cô nàng sâu xanh lá hết mực!'
    },
    {
      badge: '🐛 Quẻ Con Sâu Xanh Lá #06',
      emoji: '🐛🎂',
      headline: 'Hóa Bướm Rực Rỡ Ở Tuổi 19!',
      body: 'Chú sâu xanh lá bé nhỏ năm nào nay bước sang tuổi 19 thật rực rỡ — mọi dự định ấp ủ đều nở hoa thật đẹp!'
    },
    {
      badge: '🍓 Quẻ Ngọt Ngào #07',
      emoji: '🍓🧁',
      headline: 'Ăn Ngon Không Lo Tăng Cân!',
      body: 'Đi ăn quán nào cũng trúng món tủ, uống cốc nào cũng hợp vị — niềm vui nhỏ xíu nhưng hạnh phúc siêu to!'
    },
    {
      badge: '🌟 Quẻ May Mắn #08',
      emoji: '🍀⭐',
      headline: 'Đi Ra Đường Toàn Gặp Đèn Xanh!',
      body: 'Từ học tập, công việc tới những chuyến đi chơi — mọi con đường tuổi mới của Khánh Linh đều suôn sẻ bất ngờ!'
    }
  ];

  /* ------------------------------------------------------------------------
     2. WEB AUDIO MUSIC BOX (Synthesized Happy Birthday + Cheerful Chimes)
     Zero external MP3 dependencies — crisp celesta/music-box bell sound!
     ------------------------------------------------------------------------ */
  class BirthdayAudio {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.loopTimer = null;
      this.stepIndex = 0;

      // Happy Birthday melody: [frequencyHz, durationBeats]
      this.melody = [
        [392.00, 0.75], [392.00, 0.25], [440.00, 1.0], [392.00, 1.0], [523.25, 1.0], [493.88, 2.0],
        [392.00, 0.75], [392.00, 0.25], [440.00, 1.0], [392.00, 1.0], [587.33, 1.0], [523.25, 2.0],
        [392.00, 0.75], [392.00, 0.25], [783.99, 1.0], [659.25, 1.0], [523.25, 1.0], [493.88, 1.0], [440.00, 1.5],
        [698.46, 0.75], [698.46, 0.25], [659.25, 1.0], [523.25, 1.0], [587.33, 1.0], [523.25, 2.4]
      ];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return this.ctx;
    }

    playBellNote(freq, durationSec = 0.5, volume = 0.085) {
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      const harmGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.35);

      harmGain.gain.setValueAtTime(0.0001, now);
      harmGain.gain.exponentialRampToValueAtTime(volume * 0.28, now + 0.012);
      harmGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.65);

      osc.connect(gain);
      harmonic.connect(harmGain);
      gain.connect(ctx.destination);
      harmGain.connect(ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + durationSec + 0.4);
      harmonic.stop(now + durationSec + 0.4);
    }

    startMusic() {
      if (this.isPlaying) return;
      if (!this.ensureContext()) return;
      this.isPlaying = true;
      this.scheduleNextNote();
      this.syncToggleUI();
    }

    stopMusic() {
      this.isPlaying = false;
      if (this.loopTimer) {
        clearTimeout(this.loopTimer);
        this.loopTimer = null;
      }
      this.syncToggleUI();
    }

    toggleMusic() {
      if (this.isPlaying) {
        this.stopMusic();
      } else {
        this.startMusic();
      }
    }

    scheduleNextNote() {
      if (!this.isPlaying) return;
      const [freq, beats] = this.melody[this.stepIndex];
      const beatMs = 420;
      const durMs = beats * beatMs;
      this.playBellNote(freq, durMs / 1000, 0.075);

      this.stepIndex = (this.stepIndex + 1) % this.melody.length;
      const pauseExtra = this.stepIndex === 0 ? 900 : 0;
      this.loopTimer = setTimeout(() => this.scheduleNextNote(), durMs + pauseExtra);
    }

    playCoinChime() {
      // Playful "ting ting!" for Siêu Giàu wish
      this.playBellNote(987.77, 0.25, 0.09);
      setTimeout(() => this.playBellNote(1318.51, 0.45, 0.09), 110);
    }

    playSparkleChime() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        setTimeout(() => this.playBellNote(f, 0.35, 0.07), idx * 70);
      });
    }

    playPopSound() {
      this.playBellNote(659.25, 0.16, 0.06);
      setTimeout(() => this.playBellNote(880.0, 0.24, 0.065), 65);
    }

    syncToggleUI() {
      const icon = document.getElementById('musicIcon');
      const label = document.getElementById('musicLabel');
      if (!icon || !label) return;
      icon.textContent = this.isPlaying ? '🎵' : '🔇';
      label.textContent = this.isPlaying ? 'Nhạc: Bật' : 'Nhạc: Tắt';
    }
  }

  const audio = new BirthdayAudio();

  /* ------------------------------------------------------------------------
     3. CANVAS CONFETTI & THEMED PARTICLE BURST ENGINE
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('confettiCanvas');
  const ctx2d = canvas.getContext('2d');
  let particles = [];
  let animFrameId = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const PARTICLE_THEMES = {
    celebration: {
      colors: ['#47c959', '#9ef080', '#ffe159', '#ff7ba9', '#ffffff', '#229a42'],
      emojis: ['🌿', '🍀', '🎂', '✨', '💚', '🐛']
    },
    beauty: {
      colors: ['#ff85b3', '#ffc2da', '#fff0f6', '#ffe066', '#83e879'],
      emojis: ['🌸', '✨', '💖', '🌷']
    },
    rich: {
      colors: ['#ffd84d', '#f5b112', '#fff3a8', '#4bc75b'],
      emojis: ['💰', '🪙', '✨', '🍀', '💸']
    },
    peace: {
      colors: ['#5ad163', '#a6f48e', '#e1ffd4', '#ffffff'],
      emojis: ['🍃', '🌿', '🍀', '☁️']
    },
    happy: {
      colors: ['#ff7ba9', '#ffe159', '#67de6b', '#87e5ff', '#ffffff'],
      emojis: ['💖', '🌈', '😄', '⭐', '💚']
    }
  };

  function spawnConfetti({
    x = window.innerWidth / 2,
    y = window.innerHeight * 0.42,
    count = 65,
    theme = 'celebration',
    spread = 11
  } = {}) {
    const palette = PARTICLE_THEMES[theme] || PARTICLE_THEMES.celebration;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 0.7 + 0.35) * spread;
      const isEmoji = Math.random() < 0.28;

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (Math.random() * 4.5 + 2.5),
        gravity: 0.16 + Math.random() * 0.08,
        drag: 0.985,
        size: isEmoji ? 17 + Math.random() * 10 : 7 + Math.random() * 7,
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 10,
        color: palette.colors[Math.floor(Math.random() * palette.colors.length)],
        emoji: isEmoji ? palette.emojis[Math.floor(Math.random() * palette.emojis.length)] : null,
        shape: Math.random() < 0.5 ? 'rect' : 'leaf',
        alpha: 1,
        decay: 0.008 + Math.random() * 0.007
      });
    }

    if (!animFrameId) {
      animateParticles();
    }
  }

  function animateParticles() {
    ctx2d.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha <= 0.02 || p.y > window.innerHeight + 60) {
        particles.splice(i, 1);
        continue;
      }

      ctx2d.save();
      ctx2d.globalAlpha = Math.max(0, p.alpha);
      ctx2d.translate(p.x, p.y);
      ctx2d.rotate((p.rotation * Math.PI) / 180);

      if (p.emoji) {
        ctx2d.font = `${p.size}px system-ui, sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(p.emoji, 0, 0);
      } else if (p.shape === 'leaf') {
        ctx2d.fillStyle = p.color;
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, p.size * 0.72, p.size * 0.36, 0, 0, Math.PI * 2);
        ctx2d.fill();
      } else {
        ctx2d.fillStyle = p.color;
        ctx2d.fillRect(-p.size * 0.5, -p.size * 0.32, p.size, p.size * 0.64);
      }
      ctx2d.restore();
    }

    if (particles.length > 0) {
      animFrameId = requestAnimationFrame(animateParticles);
    } else {
      animFrameId = null;
      ctx2d.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function grandFireworks() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnConfetti({ x: w * 0.25, y: h * 0.38, count: 50, theme: 'celebration', spread: 12 });
    setTimeout(() => spawnConfetti({ x: w * 0.75, y: h * 0.34, count: 50, theme: 'rich', spread: 12 }), 180);
    setTimeout(() => spawnConfetti({ x: w * 0.5, y: h * 0.3, count: 60, theme: 'happy', spread: 13 }), 360);
  }

  /* ------------------------------------------------------------------------
     4. AMBIENT FLOATING BOTANICAL LEAVES
     ------------------------------------------------------------------------ */
  function initAmbientLeaves() {
    const container = document.getElementById('ambientGarden');
    if (!container) return;
    const icons = ['🍃', '🌿', '🍀', '🌱', '✨'];
    const total = window.innerWidth < 600 ? 11 : 18;

    for (let i = 0; i < total; i++) {
      const el = document.createElement('span');
      el.className = 'floating-leaf';
      el.textContent = icons[i % icons.length];
      el.style.left = `${(i / total) * 96 + Math.random() * 4}%`;
      el.style.setProperty('--leaf-size', `${18 + Math.random() * 14}px`);
      el.style.setProperty('--leaf-opacity', `${0.32 + Math.random() * 0.35}`);
      el.style.setProperty('--leaf-dur', `${15 + Math.random() * 14}s`);
      el.style.setProperty('--leaf-delay', `-${Math.random() * 20}s`);
      el.style.setProperty('--leaf-sway', `${(Math.random() > 0.5 ? 1 : -1) * (24 + Math.random() * 34)}px`);
      container.appendChild(el);
    }
  }

  /* ------------------------------------------------------------------------
     5. TOAST NOTIFICATION HELPER
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toastBanner');
  let toastTimeout = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     6. INTRO CURTAIN INTERACTION
     ------------------------------------------------------------------------ */
  const introCurtain = document.getElementById('introCurtain');
  const openGiftBtn = document.getElementById('openGiftBtn');
  const openSilentBtn = document.getElementById('openSilentBtn');

  if (introCurtain) {
    document.body.classList.add('no-scroll');
  }

  function revealWebsite(withMusic) {
    if (!introCurtain) return;
    introCurtain.classList.add('is-hidden');
    document.body.classList.remove('no-scroll');

    if (withMusic) {
      audio.startMusic();
    }
    grandFireworks();
    showToast('🎂 Chúc mừng sinh nhật Nguyễn Thị Khánh Linh — Con Sâu Xanh Lá! 💚');
  }

  openGiftBtn?.addEventListener('click', () => revealWebsite(true));
  openSilentBtn?.addEventListener('click', () => revealWebsite(false));

  /* ------------------------------------------------------------------------
     7. TOP VINE SCROLL PROGRESS & INTERSECTION REVEAL
     ------------------------------------------------------------------------ */
  const vineFill = document.getElementById('vineFill');

  function updateVineProgress() {
    if (!vineFill) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(4, (window.scrollY / maxScroll) * 100));
    vineFill.style.width = `${pct}%`;
  }
  window.addEventListener('scroll', updateVineProgress, { passive: true });
  updateVineProgress();

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     8. FLOATING CONTROLS & HERO MASCOT INTERACTION
     ------------------------------------------------------------------------ */
  document.getElementById('musicToggle')?.addEventListener('click', () => {
    audio.toggleMusic();
    showToast(audio.isPlaying ? '🎵 Đang phát nhạc hộp Chúc Mừng Sinh Nhật!' : '🔇 Đã tạm tắt nhạc sinh nhật');
  });

  document.getElementById('confettiBtn')?.addEventListener('click', () => {
    audio.playSparkleChime();
    grandFireworks();
  });

  document.getElementById('heroCelebrateBtn')?.addEventListener('click', () => {
    audio.playSparkleChime();
    grandFireworks();
    showToast('🎉 Sinh nhật siêu rực rỡ nhé Nguyễn Thị Khánh Linh! 🌿💚');
  });

  const heroMascotBtn = document.getElementById('heroMascotBtn');
  const mascotBubble = document.getElementById('mascotBubble');
  let quoteIndex = 0;

  heroMascotBtn?.addEventListener('click', () => {
    const quote = MASCOT_QUOTES[quoteIndex % MASCOT_QUOTES.length];
    quoteIndex++;
    if (mascotBubble) {
      mascotBubble.textContent = quote;
      mascotBubble.style.transform = 'scale(1.06)';
      setTimeout(() => { mascotBubble.style.transform = 'scale(1)'; }, 200);
    }

    heroMascotBtn.classList.remove('is-excited');
    void heroMascotBtn.offsetWidth;
    heroMascotBtn.classList.add('is-excited');

    const rect = heroMascotBtn.getBoundingClientRect();
    spawnConfetti({
      x: rect.left + rect.width / 2,
      y: rect.top + 30,
      count: 26,
      theme: 'celebration',
      spread: 8.5
    });
    audio.playPopSound();
  });

  /* ------------------------------------------------------------------------
     9. FOUR INTERACTIVE WISH CARDS
     ------------------------------------------------------------------------ */
  const collectedWishes = new Set();
  const wishCountEl = document.getElementById('wishCollectedCount');
  const wishBannerEl = document.getElementById('wishProgressBanner');

  const WISH_TOASTS = {
    beauty: '🌸 Đã nạp 1000% năng lượng Xinh Đẹp Rạng Ngời cho Khánh Linh!',
    rich: '💰 Ting ting! Đã kích hoạt chế độ Siêu Giàu — tiền vào như nước!',
    peace: '🍃 Phù! Thổi bay sạch muộn phiền — chỉ giữ lại bình yên cho Linh!',
    happy: '💖 Đã gửi trọn bầu trời Hạnh Phúc cho cô nàng hay nói hay cười!'
  };

  function activateWishCard(card) {
    const wishKey = card.dataset.wish;
    const rect = card.getBoundingClientRect();

    spawnConfetti({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height * 0.4,
      count: 42,
      theme: wishKey,
      spread: 10
    });

    if (wishKey === 'rich') {
      audio.playCoinChime();
    } else {
      audio.playPopSound();
    }

    card.classList.add('is-collected');
    collectedWishes.add(wishKey);

    if (wishCountEl) {
      wishCountEl.textContent = `${collectedWishes.size} / 4`;
    }

    if (collectedWishes.size === 4 && wishBannerEl && !wishBannerEl.classList.contains('is-complete')) {
      wishBannerEl.classList.add('is-complete');
      wishBannerEl.innerHTML = '🏆 <strong>Tuyệt vời!</strong> Linh đã gom đủ 4 chiếc lá: <strong>Xinh đẹp • Siêu giàu • Ít buồn phiền • Hạnh phúc</strong>! 🎉';
      setTimeout(() => {
        audio.playSparkleChime();
        grandFireworks();
      }, 280);
    } else {
      showToast(WISH_TOASTS[wishKey] || '🍀 Đã nhận điều ước sinh nhật!');
    }
  }

  document.querySelectorAll('.wish-card').forEach((card) => {
    card.addEventListener('click', () => activateWishCard(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateWishCard(card);
      }
    });
  });

  /* ------------------------------------------------------------------------
     10. INTERACTIVE BLOW-OUT BIRTHDAY CAKE
     ------------------------------------------------------------------------ */
  const candles = Array.from(document.querySelectorAll('.candle'));
  const cakeStatus = document.getElementById('cakeStatus');
  const blowAllBtn = document.getElementById('blowAllBtn');
  const relightBtn = document.getElementById('relightBtn');

  function updateCakeState() {
    const litCount = candles.filter((c) => !c.classList.contains('is-blown')).length;

    if (litCount === 0) {
      if (cakeStatus) {
        cakeStatus.innerHTML = '🎉 <strong>Chúc mừng! Tất cả nến đã tắt!</strong> Điều ước tuổi 19 của Nguyễn Thị Khánh Linh chắc chắn sẽ thành hiện thực! 💚✨';
      }
      if (blowAllBtn) blowAllBtn.hidden = true;
      if (relightBtn) relightBtn.hidden = false;

      audio.playSparkleChime();
      grandFireworks();
      showToast('🎂 Điều ước tuổi 19 đã được gửi lên vũ trụ xanh lá! 💚');
    } else {
      if (cakeStatus) {
        cakeStatus.innerHTML = `🕯️ Còn <strong>${litCount}</strong> ngọn nến đang sáng lung linh — nhắm mắt ước đi nào!`;
      }
      if (blowAllBtn) blowAllBtn.hidden = false;
      if (relightBtn) relightBtn.hidden = true;
    }
  }

  function blowCandle(candleEl) {
    if (candleEl.classList.contains('is-blown')) return;
    candleEl.classList.add('is-blown');
    audio.playPopSound();

    const rect = candleEl.getBoundingClientRect();
    spawnConfetti({
      x: rect.left + rect.width / 2,
      y: rect.top + 10,
      count: 14,
      theme: 'peace',
      spread: 6.5
    });
    updateCakeState();
  }

  candles.forEach((candle) => {
    candle.addEventListener('click', () => blowCandle(candle));
    candle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        blowCandle(candle);
      }
    });
  });

  blowAllBtn?.addEventListener('click', () => {
    const stillLit = candles.filter((c) => !c.classList.contains('is-blown'));
    stillLit.forEach((candle, idx) => {
      setTimeout(() => blowCandle(candle), idx * 120);
    });
  });

  relightBtn?.addEventListener('click', () => {
    candles.forEach((candle) => candle.classList.remove('is-blown'));
    updateCakeState();
    audio.playPopSound();
    showToast('🕯️ Đã thắp nến lại rồi — ước thêm điều ước nữa đi Linh ơi!');
  });

  /* ------------------------------------------------------------------------
     11. LUCKY LEAF FORTUNE PULLER ("BỐC QUẺ LÁ XANH")
     ------------------------------------------------------------------------ */
  const fortuneCard = document.getElementById('fortuneCard');
  const fortuneBadge = document.getElementById('fortuneBadge');
  const fortuneEmoji = document.getElementById('fortuneEmoji');
  const fortuneHeadline = document.getElementById('fortuneHeadline');
  const fortuneBody = document.getElementById('fortuneBody');
  const fortuneCountEl = document.getElementById('fortuneCount');
  const drawFortuneBtn = document.getElementById('drawFortuneBtn');

  let lastFortuneIdx = -1;
  let fortuneDraws = 0;

  drawFortuneBtn?.addEventListener('click', () => {
    let nextIdx;
    do {
      nextIdx = Math.floor(Math.random() * LUCKY_FORTUNES.length);
    } while (nextIdx === lastFortuneIdx && LUCKY_FORTUNES.length > 1);
    lastFortuneIdx = nextIdx;
    fortuneDraws++;

    const f = LUCKY_FORTUNES[nextIdx];
    if (fortuneBadge) fortuneBadge.textContent = f.badge;
    if (fortuneEmoji) fortuneEmoji.textContent = f.emoji;
    if (fortuneHeadline) fortuneHeadline.textContent = f.headline;
    if (fortuneBody) fortuneBody.textContent = f.body;
    if (fortuneCountEl) fortuneCountEl.textContent = String(fortuneDraws);

    if (fortuneCard) {
      fortuneCard.classList.remove('is-flipping');
      void fortuneCard.offsetWidth;
      fortuneCard.classList.add('is-flipping');
      const rect = fortuneCard.getBoundingClientRect();
      spawnConfetti({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height * 0.35,
        count: 32,
        theme: nextIdx === 0 ? 'rich' : 'celebration',
        spread: 9
      });
    }

    if (nextIdx === 0) {
      audio.playCoinChime();
    } else {
      audio.playPopSound();
    }
  });

  /* ------------------------------------------------------------------------
     12. FINAL LETTER CELEBRATION BUTTON
     ------------------------------------------------------------------------ */
  document.getElementById('finalWishBtn')?.addEventListener('click', () => {
    audio.playSparkleChime();
    grandFireworks();
    showToast('💚 Gửi trọn niềm vui và thật nhiều hạnh phúc tới Nguyễn Thị Khánh Linh! 🎂');
  });

  /* ------------------------------------------------------------------------
     13. PHOTO GALLERY LIGHTBOX MODAL
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let activePhotoIndex = 0;

  function renderLightbox() {
    const item = GALLERY_ITEMS[activePhotoIndex];
    if (!item || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  }

  function openLightbox(index) {
    activePhotoIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    renderLightbox();
    if (lightbox) {
      lightbox.hidden = false;
      document.body.classList.add('no-scroll');
      lightboxClose?.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('no-scroll');
  }

  document.querySelectorAll('[data-lightbox-index]').forEach((trigger) => {
    const idx = Number(trigger.dataset.lightboxIndex);
    trigger.addEventListener('click', () => openLightbox(idx));
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxBackdrop?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => {
    activePhotoIndex = (activePhotoIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    renderLightbox();
  });
  lightboxNext?.addEventListener('click', () => {
    activePhotoIndex = (activePhotoIndex + 1) % GALLERY_ITEMS.length;
    renderLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      activePhotoIndex = (activePhotoIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      renderLightbox();
    }
    if (e.key === 'ArrowRight') {
      activePhotoIndex = (activePhotoIndex + 1) % GALLERY_ITEMS.length;
      renderLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  initAmbientLeaves();
})();
