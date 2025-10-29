(() => {
  const CORRECT_PIN = '291008';
  const NAME = 'Nawla Al-Fath Mumtaz Susanto';
  const AUTO_PLAY_BGM = true;

  const pageLock = document.getElementById('page-lock');
  const pageGift = document.getElementById('page-gift');
  const pageBday = document.getElementById('page-bday');
  const dots = Array.from(document.querySelectorAll('.pin-display .dot'));
  const numpad = document.getElementById('numpad');
  const giftBox = document.getElementById('giftBox');
  const openGiftBtn = document.getElementById('openGiftBtn');
  const bgm = document.getElementById('bgm');
  const confettiCanvas = document.getElementById('confetti-canvas');
  const contentBox = document.getElementById('contentBox');

  let pin = '';

  function updateDots(){ dots.forEach((d,i)=> d.classList.toggle('active', i < pin.length)); }

  function resetPin(shake=false){
    pin='';
    updateDots();
    if(shake){
      const card = document.querySelector('.lock-card');
      card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
      if(navigator.vibrate) navigator.vibrate(120);
    }
  }

  numpad.addEventListener('click', e=>{
    const btn = e.target.closest('button'); if(!btn) return;
    const val = btn.textContent.trim();
    if(btn.classList.contains('clear')){ pin = pin.slice(0,-1); updateDots(); return; }
    if(btn.classList.contains('ok')){ checkPin(); return; }
    if(pin.length < 6){ pin += val; updateDots(); if(pin.length===6) setTimeout(checkPin,220); }
  });

  function checkPin(){
    if(pin === CORRECT_PIN){
      pageLock.classList.remove('active');
      pageGift.classList.add('active');
    } else resetPin(true);
  }

  // 🎁 buka kado — efek rame + musik
  function openGiftSequence(){
    giftBox.classList.add('open');
    playBgm();
    confettiBurst();
    spawnBalloons();
    setTimeout(()=>{
      pageGift.classList.remove('active');
      pageBday.classList.add('active');
    }, 1800);
  }

  openGiftBtn.addEventListener('click', openGiftSequence);
  giftBox.addEventListener('click', openGiftSequence);

  // Musik
  function playBgm(){ bgm.volume = 0.3; bgm.play().catch(()=>{}); }

  // 🎈 Balon terbang
  function spawnBalloons(){
    for(let i=0;i<15;i++){
      const b = document.createElement('div');
      b.className='balloon';
      b.style.left=Math.random()*100+'%';
      b.style.background=`hsl(${Math.random()*360},80%,80%)`;
      b.style.animationDuration = 5 + Math.random()*3 + 's';
      document.body.appendChild(b);
      setTimeout(()=>b.remove(),8000);
    }
  }

  // 🎊 Confetti
  function confettiBurst(){
    const ctx = confettiCanvas.getContext('2d');
    let W = confettiCanvas.width = window.innerWidth;
    let H = confettiCanvas.height = window.innerHeight;
    const colors = ['#ffb6c1','#ffd1e8','#ffe7f2','#fff0f6'];
    const pieces = [];
    for(let i=0;i<80;i++){
      pieces.push({
        x:Math.random()*W, y:Math.random()*H/2, s:4+Math.random()*6,
        color:colors[Math.floor(Math.random()*colors.length)],
        vy:2+Math.random()*3, vx:(Math.random()-0.5)*2
      });
    }
    function draw(){
      ctx.clearRect(0,0,W,H);
      for(let p of pieces){
        p.y+=p.vy; p.x+=p.vx;
        ctx.fillStyle=p.color;
        ctx.fillRect(p.x,p.y,p.s,p.s);
        if(p.y>H)p.y=-10;
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  // konten profile halus
  const btnProfile=document.getElementById('btnProfile');
  const btnSeventeen=document.getElementById('btnSeventeen');
  const btnRead=document.getElementById('btnRead');

  function showContent(html){
    contentBox.classList.remove('show');
    void contentBox.offsetWidth;
    contentBox.innerHTML = html;
    setTimeout(()=>contentBox.classList.add('show'),100);
  }

  btnProfile.addEventListener('click',()=>{
    showContent(`
      <div class="fadein">
        <h3>💗 ${NAME.split(' ')[0]}'s Little Profile</h3>
        <p>Lucu, nyebelin, tapi selalu bikin senyum tiap kali muncul 😝</p>
        <p>Suka ngemil, suka drama, dan punya tawa yang auto bikin adem 🩷</p>
      </div>
    `);
  });

  // foto 17
  const slides = [
    'images/WhatsApp Image 2025-10-26 at 18.13.09_bf999ce7.jpg',
    'images/WhatsApp Image 2025-10-26 at 18.13.08_fc1bb39b.jpg',
    'images/WhatsApp Image 2025-10-28 at 22.32.33_23812c49.jpg',
    'images/WhatsApp Image 2025-10-26 at 18.13.54_1a270dbc.jpg'
  ];
  let slideIndex = 0;

  function showSlide(i){
    slideIndex = (i + slides.length) % slides.length;
    showContent(`
      <div class="slideshow fadein">
        <img src="${slides[slideIndex]}" alt="foto ${slideIndex+1}" />
        <div class="slide-controls">
          <button id="prevSlide">⬅️</button>
          <button id="nextSlide">➡️</button>
        </div>
      </div>
    `);
    document.getElementById('prevSlide').addEventListener('click',()=>showSlide(slideIndex-1));
    document.getElementById('nextSlide').addEventListener('click',()=>showSlide(slideIndex+1));
  }
  btnSeventeen.addEventListener('click',()=>showSlide(0));

  btnRead.addEventListener('click',()=>{
    showContent(`<div class="fadein"><h3>💌 Dari seseorang</h3><p>Selamat ulang tahun, ${NAME.split(' ')[0]}! Semoga tahun ini penuh tawa, pelukan hangat, dan momen manis yang ga bakal dilupain 😚</p></div>`);
  });
})();
