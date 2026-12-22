/* ============================================================
   53Studios · oyun-merkezi.js
   Oyun Merkezi: veri odaklı oyun kataloğu ve mini oyun motorları.
   Yeni oyun eklemek için CATALOG listesine bir kayıt ekle.
   ============================================================ */

(() => {
  'use strict';

  /* ---------- yardımcılar ---------- */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const shuffle = (list) => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const sample = (list, count) => shuffle(list).slice(0, count);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const trLower = (text) => text.toLocaleLowerCase('tr-TR');

  /* ---------- veri setleri ---------- */

  const ANIMALS = ['🐰', '🐻', '🐸', '🦊', '🐥', '🐢', '🐞', '🐟'];
  const SEA = ['🐠', '🐙', '🦀', '🐬', '🐚', '🦑', '🐳', '🦐'];

  const PALETTE = [
    { name: 'Kırmızı', css: '#FF6B6B' },
    { name: 'Mavi', css: '#4D96FF' },
    { name: 'Sarı', css: '#FFD93D' },
    { name: 'Yeşil', css: '#51CF66' },
    { name: 'Turuncu', css: '#FF9F43' },
    { name: 'Mor', css: '#B197FC' }
  ];

  const LETTER_WORDS = [
    { word: 'Elma', emoji: '🍎' },
    { word: 'Kedi', emoji: '🐱' },
    { word: 'Balık', emoji: '🐟' },
    { word: 'Güneş', emoji: '☀️' },
    { word: 'Araba', emoji: '🚗' },
    { word: 'Muz', emoji: '🍌' },
    { word: 'Tavşan', emoji: '🐰' },
    { word: 'İnek', emoji: '🐮' }
  ];

  const ALPHABET = 'ABCÇDEFGHIİJKLMNOÖPRSŞTUÜVYZ'.split('');

  const OPPOSITES = [
    ['Büyük', 'Küçük'],
    ['Uzun', 'Kısa'],
    ['Sıcak', 'Soğuk'],
    ['Hızlı', 'Yavaş'],
    ['Aydınlık', 'Karanlık'],
    ['Tatlı', 'Acı'],
    ['Yukarı', 'Aşağı'],
    ['Kirli', 'Temiz']
  ];

  const FRUITS = [
    ['🍎', 'Elma'], ['🍌', 'Muz'], ['🍓', 'Çilek'], ['🍇', 'Üzüm'],
    ['🍊', 'Portakal'], ['🍉', 'Karpuz'], ['🍒', 'Kiraz'], ['🍑', 'Şeftali']
  ];

  const ANIMAL_NAMES = [
    ['🐶', 'Köpek'], ['🐱', 'Kedi'], ['🐘', 'Fil'], ['🦁', 'Aslan'],
    ['🐢', 'Kaplumbağa'], ['🐸', 'Kurbağa'], ['🦊', 'Tilki'], ['🐰', 'Tavşan']
  ];

  const SKY = [
    ['☀️', 'Güneş'], ['🌙', 'Ay'], ['⭐', 'Yıldız'],
    ['🌍', 'Dünya'], ['🪐', 'Satürn'], ['🚀', 'Roket']
  ];

  const EMOTIONS = [
    ['😀', 'Mutlu'], ['😢', 'Üzgün'], ['😡', 'Kızgın'], ['😴', 'Uykulu'],
    ['😱', 'Korkmuş'], ['🤔', 'Düşünceli'], ['😍', 'Sevgi dolu'], ['🤒', 'Hasta']
  ];

  const PROFESSIONS = [
    ['🧑‍⚕️', 'Doktor'], ['🧑‍🍳', 'Aşçı'], ['🧑‍🏫', 'Öğretmen'], ['🧑‍🚀', 'Astronot'],
    ['👮', 'Polis'], ['🧑‍🌾', 'Çiftçi'], ['🧑‍🔧', 'Tamirci'], ['🧑‍🎨', 'Ressam']
  ];

  const ODD_GROUPS = [
    { name: 'hayvanlar', items: ['🐶', '🐱', '🐰', '🐸', '🦊'] },
    { name: 'meyveler', items: ['🍎', '🍌', '🍓', '🍇', '🍊'] },
    { name: 'araçlar', items: ['🚗', '🚌', '🚲', '✈️', '🚀'] },
    { name: 'gökyüzü', items: ['☀️', '🌙', '⭐', '☁️', '🌈'] },
    { name: 'spor', items: ['⚽', '🏀', '🎾', '🏈', '🎯'] },
    { name: 'yiyecek', items: ['🍕', '🍔', '🍟', '🥪', '🍩'] }
  ];

  const STORY_WORDS = [
    { word: 'KELEBEK', emoji: '🦋', hint: 'Rengârenk kanatlar' },
    { word: 'KAPLUMBAĞA', emoji: '🐢', hint: 'Yavaş ama emin' },
    { word: 'GÖKKUŞAĞI', emoji: '🌈', hint: 'Yağmurdan sonra çıkar' },
    { word: 'BİSİKLET', emoji: '🚲', hint: 'İki tekerlek' },
    { word: 'YILDIZ', emoji: '⭐', hint: 'Gece parlar' },
    { word: 'KİTAP', emoji: '📚', hint: 'Sayfaları var' },
    { word: 'BALON', emoji: '🎈', hint: 'Havada uçar' },
    { word: 'ÇİÇEK', emoji: '🌸', hint: 'Bahçede açar' }
  ];

  const VEHICLES = [
    ['🚗', 'Araba'], ['🚌', 'Otobüs'], ['🚲', 'Bisiklet'], ['🚀', 'Roket'],
    ['✈️', 'Uçak'], ['🚂', 'Tren'], ['🚢', 'Gemi'], ['🛵', 'Motosiklet']
  ];

  const BODY_PARTS = [
    ['👁️', 'Göz'], ['👂', 'Kulak'], ['👃', 'Burun'], ['👄', 'Ağız'],
    ['🦷', 'Diş'], ['🧠', 'Beyin'], ['❤️', 'Kalp'], ['🦵', 'Bacak']
  ];

  const VEGETABLES = [
    ['🥕', 'Havuç'], ['🥦', 'Brokoli'], ['🍅', 'Domates'], ['🌽', 'Mısır'],
    ['🥒', 'Salatalık'], ['🍆', 'Patlıcan'], ['🫑', 'Biber'], ['🥔', 'Patates']
  ];

  const SEASONS = [
    ['🌸', 'İlkbahar'], ['☀️', 'Yaz'], ['🍂', 'Sonbahar'], ['❄️', 'Kış']
  ];

  /* ---------- tur üreticileri (quiz oyunları) ---------- */

  function countRounds(emojis) {
    const counts = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).sort((a, b) => a - b);
    return counts.map((count) => {
      const emoji = pick(emojis);
      const wrongs = new Set();
      while (wrongs.size < 2) {
        const n = count + randInt(-3, 3);
        if (n > 0 && n !== count) wrongs.add(n);
      }
      return {
        prompt: `<p class="prompt-label">Kaç tane var?</p>
          <div class="count-row" aria-hidden="true">${Array.from({ length: count }, () => `<span>${emoji}</span>`).join('')}</div>`,
        options: shuffle([count, ...wrongs]).map((n) => ({ label: String(n), correct: n === count }))
      };
    });
  }

  function colorRounds() {
    const targets = sample(PALETTE, 3);
    const rounds = targets.map((color) => {
      const others = sample(PALETTE.filter((c) => c.name !== color.name), 2);
      return {
        prompt: `<p class="prompt-label">Bu hangi renk?</p>
          <span class="color-swatch" style="background:${color.css}" aria-hidden="true"></span>`,
        options: shuffle([color, ...others]).map((c) => ({
          label: `<span class="color-dot" style="background:${c.css}" aria-hidden="true"></span>${c.name}`,
          correct: c.name === color.name
        }))
      };
    });

    rounds.push({
      prompt: `<p class="prompt-label">Mavi + Sarı = ?</p>
        <div class="mix-row"><span class="color-dot big" style="background:#4D96FF" aria-hidden="true"></span><span aria-hidden="true">+</span><span class="color-dot big" style="background:#FFD93D" aria-hidden="true"></span></div>`,
      options: shuffle([
        { label: '<span class="color-dot" style="background:#51CF66" aria-hidden="true"></span>Yeşil', correct: true },
        { label: '<span class="color-dot" style="background:#B197FC" aria-hidden="true"></span>Mor', correct: false },
        { label: '<span class="color-dot" style="background:#FF9F43" aria-hidden="true"></span>Turuncu', correct: false }
      ])
    });

    return rounds;
  }

  function letterRounds() {
    return sample(LETTER_WORDS, 4).map(({ word, emoji }) => {
      const first = word[0];
      const rest = word.slice(1);
      const wrongs = sample(ALPHABET.filter((letter) => letter !== first), 2);
      return {
        prompt: `<p class="prompt-label">Kelimeyi tamamla</p>
          <div class="letter-word">
            <span class="letter-emoji" aria-hidden="true">${emoji}</span>
            <span class="letter-mask">_${rest}</span>
          </div>`,
        options: shuffle([first, ...wrongs]).map((letter) => ({ label: letter, correct: letter === first }))
      };
    });
  }

  function patternRounds() {
    const pool = ['🌸', '🍀', '⭐', '🐞', '🍄', '🌼', '🐝', '🍓'];
    const shapes = [
      { seq: ['a', 'b', 'a', 'b', 'a'], next: 'b' },
      { seq: ['a', 'a', 'b', 'a', 'a'], next: 'b' },
      { seq: ['a', 'b', 'b', 'a', 'b'], next: 'b' },
      { seq: ['a', 'a', 'b', 'b', 'a'], next: 'a' }
    ];

    return shapes.map(({ seq, next }) => {
      const [a, b] = sample(pool, 2);
      const map = { a, b };
      const answer = map[next];
      const decoys = sample(pool.filter((emoji) => emoji !== answer), 2);
      return {
        prompt: `<p class="prompt-label">Sırada ne var?</p>
          <div class="pattern-row" aria-hidden="true">${seq.map((key) => `<span>${map[key]}</span>`).join('')}<span class="q-mark">?</span></div>`,
        options: shuffle([answer, ...decoys]).map((emoji) => ({
          label: `<span class="opt-emoji">${emoji}</span>`,
          correct: emoji === answer
        }))
      };
    });
  }

  function additionRounds() {
    return Array.from({ length: 5 }, () => {
      const a = randInt(1, 9);
      const b = randInt(1, 9);
      const answer = a + b;
      const wrongs = new Set();
      while (wrongs.size < 2) {
        const n = answer + randInt(-4, 4);
        if (n >= 0 && n !== answer) wrongs.add(n);
      }
      return {
        prompt: `<p class="prompt-label">Toplamı bul</p><p class="math-prompt">${a} + ${b} = ?</p>`,
        options: shuffle([answer, ...wrongs]).map((n) => ({ label: String(n), correct: n === answer }))
      };
    });
  }

  function subtractionRounds() {
    return Array.from({ length: 5 }, () => {
      const big = randInt(2, 10);
      const small = randInt(1, big);
      const answer = big - small;
      const wrongs = new Set();
      while (wrongs.size < 2) {
        const n = answer + randInt(-4, 4);
        if (n >= 0 && n !== answer) wrongs.add(n);
      }
      return {
        prompt: `<p class="prompt-label">Farkı bul</p><p class="math-prompt">${big} − ${small} = ?</p>`,
        options: shuffle([answer, ...wrongs]).map((n) => ({ label: String(n), correct: n === answer }))
      };
    });
  }

  function multiplicationRounds() {
    return Array.from({ length: 5 }, () => {
      const a = randInt(2, 6);
      const b = randInt(2, 6);
      const answer = a * b;
      const wrongs = new Set();
      while (wrongs.size < 2) {
        const n = answer + randInt(-6, 6);
        if (n > 0 && n !== answer) wrongs.add(n);
      }
      return {
        prompt: `<p class="prompt-label">Çarpımı bul</p><p class="math-prompt">${a} × ${b} = ?</p>`,
        options: shuffle([answer, ...wrongs]).map((n) => ({ label: String(n), correct: n === answer }))
      };
    });
  }

  function oppositeRounds() {
    const allWords = OPPOSITES.flat();
    return sample(OPPOSITES, 4).map(([a, b]) => {
      const flip = Math.random() < 0.5;
      const shown = flip ? b : a;
      const answer = flip ? a : b;
      const decoys = sample(allWords.filter((word) => word !== answer && word !== shown), 2);
      return {
        prompt: `<p class="prompt-label">Zıt anlamlısı hangisi?</p><p class="math-prompt">${shown}</p>`,
        options: shuffle([answer, ...decoys]).map((word) => ({ label: word, correct: word === answer }))
      };
    });
  }

  function namingRounds(items, question) {
    return sample(items, 4).map(([emoji, name]) => {
      const decoys = sample(items.filter(([, n]) => n !== name).map(([, n]) => n), 2);
      return {
        prompt: `<p class="prompt-label">${question}</p><div class="big-emoji" aria-hidden="true">${emoji}</div>`,
        options: shuffle([name, ...decoys]).map((n) => ({ label: n, correct: n === name }))
      };
    });
  }

  function evenOddRounds() {
    return Array.from({ length: 5 }, () => {
      const n = randInt(1, 20);
      const even = n % 2 === 0;
      return {
        prompt: `<p class="prompt-label">Bu sayı tek mi, çift mi?</p><p class="math-prompt">${n}</p>`,
        options: shuffle([
          { label: 'Tek', correct: !even },
          { label: 'Çift', correct: even }
        ])
      };
    });
  }

  function compareRounds() {
    return Array.from({ length: 5 }, () => {
      const a = randInt(1, 20);
      let b = randInt(1, 20);
      while (b === a) b = randInt(1, 20);
      const answer = Math.max(a, b);
      return {
        prompt: `<p class="prompt-label">Hangisi daha büyük?</p><p class="math-prompt">${a} ve ${b}</p>`,
        options: shuffle([a, b]).map((n) => ({ label: String(n), correct: n === answer }))
      };
    });
  }

  function oddOneOutRounds() {
    return sample(ODD_GROUPS, 4).map((group) => {
      const other = pick(ODD_GROUPS.filter((g) => g.name !== group.name));
      const odd = pick(other.items);
      const shown = shuffle([...sample(group.items, 3), odd]);
      return {
        prompt: `<p class="prompt-label">Tuhaf olanı bul</p><p class="riddle-hint">Diğerlerinden farklı olan hangisi?</p>`,
        options: shown.map((emoji) => ({ label: `<span class="opt-emoji">${emoji}</span>`, correct: emoji === odd }))
      };
    });
  }

  function wordScrambleRounds() {
    return sample(STORY_WORDS, 5).map(({ word, emoji, hint }) => {
      const letters = shuffle([...word]);
      if (letters.join('') === word) letters.reverse();
      const decoys = sample(STORY_WORDS.filter((w) => w.word !== word).map((w) => w.word), 2);
      return {
        prompt: `<p class="prompt-label">Karışan harfleri düzelt</p>
          <div class="scramble-word" aria-hidden="true">${letters.map((letter) => `<span>${letter}</span>`).join('')}</div>
          <p class="scramble-hint">${emoji} ${hint}</p>`,
        options: shuffle([word, ...decoys]).map((w) => ({ label: w, correct: w === word }))
      };
    });
  }

  /* ---------- katalog ---------- */

  const CATALOG = [
    /* Eğitici */
    { id: 'sayi-ormani', title: 'Sayı Ormanı', icon: '🌳', category: 'Eğitici', desc: 'Hayvanları say, doğru sayıyı seç.', engine: 'quiz', rounds: () => countRounds(ANIMALS) },
    { id: 'sayi-denizi', title: 'Sayı Denizi', icon: '🐠', category: 'Eğitici', desc: 'Deniz canlılarını say ve eşleştir.', engine: 'quiz', rounds: () => countRounds(SEA) },
    { id: 'renk-diyari', title: 'Renk Diyarı', icon: '🎨', category: 'Eğitici', desc: 'Renkleri tanı, renkleri karıştır.', engine: 'quiz', rounds: colorRounds },
    { id: 'harf-balonu', title: 'Harf Balonu', icon: '🎈', category: 'Eğitici', desc: 'Eksik ilk harfi tamamla.', engine: 'quiz', rounds: letterRounds },
    { id: 'mantik-bahcesi', title: 'Mantık Bahçesi', icon: '🧩', category: 'Eğitici', desc: 'Sıradaki deseni bul.', engine: 'quiz', rounds: patternRounds },
    { id: 'toplama-ustasi', title: 'Toplama Ustası', icon: '➕', category: 'Eğitici', desc: 'Küçük toplama işlemleri.', engine: 'quiz', rounds: additionRounds },
    { id: 'cikarma-dedektifi', title: 'Çıkarma Dedektifi', icon: '➖', category: 'Eğitici', desc: 'Farkı bul, dedektif ol.', engine: 'quiz', rounds: subtractionRounds },
    { id: 'zit-anlamlilar', title: 'Zıt Anlamlılar', icon: '🔄', category: 'Kelime', desc: 'Kelimenin zıttını seç.', engine: 'quiz', rounds: oppositeRounds },
    { id: 'meyve-tani', title: 'Meyve Tanı', icon: '🍓', category: 'Eğitici', desc: 'Meyveleri isimleriyle eşleştir.', engine: 'quiz', rounds: () => namingRounds(FRUITS, 'Bu hangi meyve?') },
    { id: 'hayvan-dostlari', title: 'Hayvan Dostları', icon: '🐾', category: 'Eğitici', desc: 'Hayvanları tanı ve isimlendir.', engine: 'quiz', rounds: () => namingRounds(ANIMAL_NAMES, 'Bu hangi hayvan?') },
    { id: 'gokyuzu-kesfi', title: 'Gökyüzü Keşfi', icon: '🪐', category: 'Eğitici', desc: 'Gökyüzündeki dostları keşfet.', engine: 'quiz', rounds: () => namingRounds(SKY, 'Bu ne?') },
    { id: 'duygu-dedektifi', title: 'Duygu Dedektifi', icon: '😊', category: 'Eğitici', desc: 'Yüz ifadelerinden duyguları tanı.', engine: 'quiz', rounds: () => namingRounds(EMOTIONS, 'Bu hangi duygu?') },
    { id: 'meslekler', title: 'Meslekler', icon: '🧑‍🚀', category: 'Eğitici', desc: 'Kim ne iş yapar? Tanı ve öğren.', engine: 'quiz', rounds: () => namingRounds(PROFESSIONS, 'Bu hangi meslek?') },
    { id: 'tek-mi-cift-mi', title: 'Tek mi Çift mi?', icon: '🔢', category: 'Eğitici', desc: 'Sayının tek mi çift mi olduğunu bul.', engine: 'quiz', rounds: evenOddRounds },
    { id: 'hangisi-buyuk', title: 'Hangisi Büyük?', icon: '⚖️', category: 'Eğitici', desc: 'İki sayıdan büyük olanı seç.', engine: 'quiz', rounds: compareRounds },
    { id: 'tuhaf-olani-bul', title: 'Tuhaf Olanı Bul', icon: '👀', category: 'Eğitici', desc: 'Gruba uymayan resmi yakala.', engine: 'quiz', rounds: oddOneOutRounds },
    { id: 'carpim-tablosu', title: 'Çarpım Tablosu', icon: '✖️', category: 'Eğitici', desc: 'Küçük çarpımları eğlenerek öğren.', engine: 'quiz', rounds: multiplicationRounds },
    { id: 'araclari-tani', title: 'Araçları Tanı', icon: '🚌', category: 'Eğitici', desc: 'Araçları isimleriyle eşleştir.', engine: 'quiz', rounds: () => namingRounds(VEHICLES, 'Bu hangi araç?') },
    { id: 'vucudumuz', title: 'Vücudumuz', icon: '🧠', category: 'Eğitici', desc: 'Vücudumuzdaki parçaları tanı.', engine: 'quiz', rounds: () => namingRounds(BODY_PARTS, 'Bu ne?') },
    { id: 'sebze-tani', title: 'Sebze Tanı', icon: '🥕', category: 'Eğitici', desc: 'Sebzeleri isimleriyle eşleştir.', engine: 'quiz', rounds: () => namingRounds(VEGETABLES, 'Bu hangi sebze?') },
    { id: 'mevsimler', title: 'Mevsimler', icon: '🍂', category: 'Eğitici', desc: 'Dört mevsimi tanı ve öğren.', engine: 'quiz', rounds: () => namingRounds(SEASONS, 'Bu hangi mevsim?') },

    /* Hafıza */
    { id: 'hafiza-uzay', title: 'Uzay Hafızası', icon: '🚀', category: 'Hafıza', desc: 'Uzay kartlarının eşlerini bul.', engine: 'memory', emojis: ['🚀', '🌙', '⭐', '🪐', '🛸', '🌌'], pairs: 4 },
    { id: 'hafiza-hayvan', title: 'Hayvan Hafızası', icon: '🐶', category: 'Hafıza', desc: 'Sevimli hayvan eşlerini bul.', engine: 'memory', emojis: ['🐶', '🐱', '🐸', '🦊', '🐼', '🐵'], pairs: 4 },
    { id: 'hafiza-meyve', title: 'Meyve Hafızası', icon: '🍇', category: 'Hafıza', desc: 'Meyve kartlarını eşleştir.', engine: 'memory', emojis: ['🍎', '🍌', '🍓', '🍇', '🍊', '🍉'], pairs: 4 },
    { id: 'hafiza-sekil', title: 'Şekil Hafızası', icon: '🔷', category: 'Hafıza', desc: 'Renkli şekilleri eşleştir.', engine: 'memory', emojis: ['🔴', '🔵', '🟡', '🟢', '🟣', '🟠'], pairs: 4 },
    { id: 'hafiza-spor', title: 'Spor Hafızası', icon: '⚽', category: 'Hafıza', desc: 'Spor malzemelerinin eşini bul.', engine: 'memory', emojis: ['⚽', '🏀', '🎾', '🏈', '🎯', '🏓'], pairs: 4 },
    { id: 'hafiza-masal', title: 'Masal Hafızası', icon: '🧚', category: 'Hafıza', desc: 'Masal dünyasının eşlerini bul.', engine: 'memory', emojis: ['🧚', '🏰', '🐉', '🦄', '👑', '🌹'], pairs: 4 },
    { id: 'hafiza-yiyecek', title: 'Yiyecek Hafızası', icon: '🍕', category: 'Hafıza', desc: 'Lezzetli kartların eşini bul.', engine: 'memory', emojis: ['🍕', '🍔', '🍟', '🌮', '🍩', '🍦'], pairs: 4 },
    { id: 'hafiza-arac', title: 'Araç Hafızası', icon: '🚗', category: 'Hafıza', desc: 'Araç kartlarını eşleştir.', engine: 'memory', emojis: ['🚗', '🚌', '🚲', '🚀', '✈️', '🚂'], pairs: 4 },
    { id: 'hafiza-duygu', title: 'Duygu Hafızası', icon: '😊', category: 'Hafıza', desc: 'Duygu kartlarının eşini bul.', engine: 'memory', emojis: ['😀', '😢', '😡', '😴', '😍', '🤔'], pairs: 4 },
    { id: 'hafiza-enstruman', title: 'Enstrüman Hafızası', icon: '🎸', category: 'Hafıza', desc: 'Müzik aletlerini eşleştir.', engine: 'memory', emojis: ['🎸', '🎺', '🥁', '🎻', '🎹', '🎷'], pairs: 4 },
    { id: 'dev-hafiza', title: 'Dev Hafıza', icon: '🧠', category: 'Hafıza', desc: '6 çift kartla hafızanı zorla!', engine: 'memory', emojis: ['🌟', '🍀', '🎈', '🎁', '🌈', '🍭'], pairs: 6 },

    /* Kelime */
    { id: 'kelime-karistir', title: 'Kelime Karıştır', icon: '🔤', category: 'Kelime', desc: 'Karışan harflerden doğru kelimeyi seç.', engine: 'quiz', rounds: wordScrambleRounds },

    /* Arcade */
    { id: 'yildiz-yakala', title: 'Yıldız Yakala', icon: '⭐', category: 'Arcade', desc: '30 saniyede yıldızları yakala!', engine: 'reaction', emoji: '⭐', duration: 30, spawnMs: 950 },
    { id: 'balon-patlat', title: 'Balon Patlat', icon: '🎈', category: 'Arcade', desc: 'Balonları patlat, puan topla.', engine: 'reaction', emoji: '🎈', duration: 25, spawnMs: 760 },
    { id: 'yilan', title: 'Yılan', icon: '🐍', category: 'Arcade', desc: 'Elmaları topla, kuyruğuna dikkat et!', engine: 'snake' },
    { id: 'xox', title: 'XOX', icon: '⭕', category: 'Arcade', desc: 'Bilgisayara karşı üç taş oyna.', engine: 'ttt' },
    { id: 'tas-kagit-makas', title: 'Taş Kağıt Makas', icon: '✊', category: 'Arcade', desc: 'Bilgisayarla şansını dene.', engine: 'rps' },
    { id: 'simon-renkleri', title: 'Simon Renkleri', icon: '🌈', category: 'Arcade', desc: 'Renk dizisini izle ve tekrarla.', engine: 'simon' },
    { id: 'elmas-avi', title: 'Elmas Avı', icon: '💎', category: 'Arcade', desc: 'Parlayan elmasları hızlıca yakala.', engine: 'reaction', emoji: '💎', duration: 25, spawnMs: 650 },
    { id: 'kostebek-vur', title: 'Köstebek Vur', icon: '🐹', category: 'Arcade', desc: 'Köstebeğin belirdiği deliğe dokun.', engine: 'reaction', emoji: '🐹', duration: 25, spawnMs: 800 },
    { id: 'hizli-yilan', title: 'Hızlı Yılan', icon: '🍓', category: 'Arcade', desc: 'Daha hızlı yılan, daha çok çilek!', engine: 'snake', speed: 110, food: '🍓' },
    { id: 'platform-macerasi', title: 'Platform Macerası', icon: '🏃', category: 'Arcade', desc: 'Zıpla, engellerden kaç, skor topla!', engine: 'platform' },

    /* Bulmaca */
    { id: 'matematik-sprint', title: 'Matematik Sprint', icon: '⏱️', category: 'Bulmaca', desc: '45 saniyede kaç işlem yapabilirsin?', engine: 'math' },
    { id: 'sayi-bulmacasi', title: 'Sayı Bulmacası', icon: '🧮', category: 'Bulmaca', desc: 'Boş kareyi kaydırıp sayıları sırala.', engine: 'puzzle' },
    { id: 'sayi-birlestir', title: 'Sayı Birleştir', icon: '🟦', category: 'Bulmaca', desc: 'Aynı sayıları birleştir, 2048’e ulaş.', engine: 'g2048' },
    { id: 'labirent', title: 'Labirent', icon: '🌀', category: 'Bulmaca', desc: 'Yıldıza giden yolu bul.', engine: 'maze' },
    { id: 'super-bulmaca', title: 'Süper Bulmaca', icon: '🧿', category: 'Bulmaca', desc: '4x4 sayı bulmacası: 1’den 15’e sırala.', engine: 'puzzle', size: 4 },

    /* Yaratıcı */
    { id: 'blok-sanati', title: 'Blok Sanatı', icon: '🧱', category: 'Yaratıcı', desc: 'Bloklarla piksel resim yap.', engine: 'blockArt' },
    { id: 'muzik-kutusu', title: 'Müzik Kutusu', icon: '🎹', category: 'Yaratıcı', desc: 'Renkli tuşlarla kendi şarkını çal.', engine: 'music' }
  ];

  /* ---------- oyun merkezi arayüzü ---------- */

  const gridEl = document.getElementById('hub-grid');
  const filtersEl = document.getElementById('hub-filters');
  const searchEl = document.getElementById('game-search');
  const countEl = document.getElementById('hub-count');
  const emptyEl = document.getElementById('hub-empty');
  const totalEl = document.getElementById('hub-total');

  const CATEGORIES = ['Tümü', ...new Set(CATALOG.map((game) => game.category))];
  let activeCategory = 'Tümü';
  let query = '';

  if (totalEl) totalEl.textContent = CATALOG.length;

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = CATEGORIES.map((category) => `
      <button class="filter-chip${category === activeCategory ? ' is-active' : ''}" type="button" data-cat="${category}" aria-pressed="${category === activeCategory}">${category}</button>
    `).join('');
  }

  function filterGames() {
    const q = trLower(query.trim());
    return CATALOG.filter((game) => {
      const inCategory = activeCategory === 'Tümü' || game.category === activeCategory;
      const inQuery = !q || trLower(`${game.title} ${game.desc} ${game.category}`).includes(q);
      return inCategory && inQuery;
    });
  }

  function renderGrid() {
    if (!gridEl) return;
    const list = filterGames();

    gridEl.innerHTML = list.map((game) => `
      <article class="hub-card">
        <div class="hub-card-top">
          <span class="hub-card-icon" aria-hidden="true">${game.icon}</span>
          <span class="hub-card-cat">${game.category}</span>
        </div>
        <h3>${game.title}</h3>
        <p>${game.desc}</p>
        <button class="game-play" type="button" data-play="${game.id}">Oyna! <span aria-hidden="true">▶</span></button>
      </article>
    `).join('');

    if (emptyEl) emptyEl.hidden = list.length > 0;
    if (countEl) countEl.textContent = list.length === CATALOG.length
      ? `${CATALOG.length} oyun · hepsi ücretsiz`
      : `${list.length} oyun bulundu`;
  }

  if (filtersEl) {
    filtersEl.addEventListener('click', (event) => {
      const chip = event.target.closest('[data-cat]');
      if (!chip) return;
      activeCategory = chip.dataset.cat;
      renderFilters();
      renderGrid();
    });
  }

  if (searchEl) {
    searchEl.addEventListener('input', () => {
      query = searchEl.value;
      renderGrid();
    });
  }

  /* ---------- oyun penceresi ---------- */

  const modal = document.getElementById('hub-modal');
  const modalTitle = document.getElementById('hub-game-title');
  const modalCat = document.getElementById('hub-game-cat');
  const modalIcon = document.getElementById('hub-game-icon');
  const modalClose = document.getElementById('hub-game-close');
  const gameBody = document.getElementById('hub-game-body');

  let lastFocused = null;
  let activeCleanup = null;

  function openGame(id) {
    const game = CATALOG.find((entry) => entry.id === id);
    if (!game || !modal) return;

    if (typeof activeCleanup === 'function') activeCleanup();
    activeCleanup = null;

    if (modal.hidden) lastFocused = document.activeElement;

    modalTitle.textContent = game.title;
    modalCat.textContent = `${game.category} · 53Studios`;
    modalIcon.textContent = game.icon;
    gameBody.innerHTML = '';
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalClose.focus();

    const engine = ENGINES[game.engine];
    if (!engine) {
      gameBody.innerHTML = '<p class="game-feedback">Bu oyun henüz hazır değil. Çok yakında! 💛</p>';
      return;
    }

    const cleanup = engine(gameBody, game);
    activeCleanup = typeof cleanup === 'function' ? cleanup : null;
  }

  function closeGame() {
    if (!modal || modal.hidden) return;

    if (typeof activeCleanup === 'function') activeCleanup();
    activeCleanup = null;

    modal.hidden = true;
    document.body.classList.remove('modal-open');
    gameBody.innerHTML = '';

    if (lastFocused && document.contains(lastFocused) && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  if (modal) {
    document.addEventListener('click', (event) => {
      const play = event.target.closest('[data-play]');
      if (play) openGame(play.dataset.play);

      if (event.target.closest('[data-hub-close]')) closeGame();
    });

    document.addEventListener('keydown', (event) => {
      if (modal.hidden) return;

      if (event.key === 'Escape') {
        closeGame();
        return;
      }

      if (event.key === 'Tab') {
        const focusables = [...modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
          .filter((el) => !el.disabled && el.offsetParent !== null);

        if (!focusables.length) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- ortak sonuç ekranı ---------- */

  function resultScreen(host, game, { emoji = '🌈', stars = '', heading, text }) {
    host.innerHTML = `
      <div class="game-result">
        <span class="result-emoji" aria-hidden="true">${emoji}</span>
        ${stars ? `<p class="result-stars" aria-hidden="true">${stars}</p>` : ''}
        <h4>${heading}</h4>
        <p>${text}</p>
        <div class="result-actions">
          <button class="btn btn-primary" type="button" data-replay>Tekrar oyna 🔁</button>
          <button class="btn btn-ghost" type="button" data-hub-close>Kapat</button>
        </div>
      </div>
    `;
    $('[data-replay]', host).addEventListener('click', () => openGame(game.id));
  }

  /* ---------- motor: quiz ---------- */

  function startQuiz(host, game) {
    const rounds = game.rounds();
    let index = 0;
    let score = 0;
    let locked = false;

    host.innerHTML = `
      <div class="game-topline">
        <span class="game-count" data-count></span>
        <div class="game-dots" data-dots aria-hidden="true"></div>
      </div>
      <div class="quiz-prompt" data-prompt></div>
      <div class="quiz-answers" data-answers></div>
      <p class="game-feedback" data-feedback aria-live="polite"></p>
      <div class="quiz-next-wrap" data-next></div>
    `;

    const countEl = $('[data-count]', host);
    const dotsEl = $('[data-dots]', host);
    const promptEl = $('[data-prompt]', host);
    const answersEl = $('[data-answers]', host);
    const feedbackEl = $('[data-feedback]', host);
    const nextEl = $('[data-next]', host);

    function drawDots() {
      dotsEl.innerHTML = rounds
        .map((_, i) => `<span class="dot${i < index ? ' done' : ''}${i === index ? ' active' : ''}"></span>`)
        .join('');
    }

    function showRound() {
      const round = rounds[index];
      locked = false;
      countEl.textContent = `${index + 1} / ${rounds.length}`;
      drawDots();
      feedbackEl.textContent = '';
      nextEl.innerHTML = '';
      promptEl.innerHTML = round.prompt;
      answersEl.innerHTML = '';

      round.options.forEach((option) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'answer-btn';
        button.innerHTML = option.label;
        button.addEventListener('click', () => choose(button, option));
        answersEl.appendChild(button);
      });
    }

    function choose(button, option) {
      if (locked) return;
      locked = true;

      $$('.answer-btn', answersEl).forEach((btn) => { btn.disabled = true; });

      if (option.correct) {
        score += 1;
        button.classList.add('is-correct');
        feedbackEl.textContent = pick(['Harika! 🌟', 'Süper! 🎉', 'Doğru! 💛', 'Bravo! 👏']);
      } else {
        button.classList.add('is-wrong');
        const correctIndex = rounds[index].options.findIndex((opt) => opt.correct);
        const correctButton = answersEl.children[correctIndex];
        if (correctButton) correctButton.classList.add('is-correct');
        feedbackEl.textContent = 'Olsun! Doğru cevap yeşil işaretli. 💡';
      }

      const isLast = index === rounds.length - 1;
      nextEl.innerHTML = `<button class="btn btn-primary" type="button" data-continue>${isLast ? 'Sonucu gör 🏁' : 'Devam →'}</button>`;
      const nextButton = $('[data-continue]', nextEl);
      nextButton.focus();
      nextButton.addEventListener('click', () => {
        index += 1;
        if (index < rounds.length) showRound();
        else finish();
      });
    }

    function finish() {
      const stars = score === rounds.length ? '⭐⭐⭐' : score >= Math.ceil(rounds.length / 2) ? '⭐⭐' : '⭐';
      resultScreen(host, game, {
        emoji: score === rounds.length ? '🏆' : '🌈',
        stars,
        heading: `${score} / ${rounds.length} doğru!`,
        text: score === rounds.length ? 'Sen bir yıldızsın, hepsini bildin!' : 'Çok iyiydin! Bir daha oynayıp yıldızları artıralım mı?'
      });
    }

    showRound();
  }

  /* ---------- motor: hafıza ---------- */

  function startMemory(host, game) {
    const pairs = Math.min(game.pairs || 4, game.emojis.length);
    const chosen = shuffle(game.emojis).slice(0, pairs);
    const deck = shuffle([...chosen, ...chosen]);
    let open = [];
    let matched = 0;
    let moves = 0;
    let busy = false;

    host.innerHTML = `
      <div class="memory-info">
        <span>Eşleri bul!</span>
        <span data-moves>0 hamle</span>
      </div>
      <div class="memory-grid" data-grid></div>
      <p class="game-feedback" data-feedback aria-live="polite">Aynı iki resmi bul.</p>
      <div class="quiz-next-wrap" data-actions></div>
    `;

    const grid = $('[data-grid]', host);
    const movesEl = $('[data-moves]', host);
    const feedbackEl = $('[data-feedback]', host);
    const actionsEl = $('[data-actions]', host);

    deck.forEach((emoji) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'memory-card';
      button.dataset.emoji = emoji;
      button.textContent = '?';
      button.setAttribute('aria-label', 'Kapalı kart');
      button.addEventListener('click', () => flip(button));
      grid.appendChild(button);
    });

    function flip(button) {
      if (busy || button.classList.contains('is-flipped') || button.classList.contains('is-matched')) return;

      button.classList.add('is-flipped');
      button.textContent = button.dataset.emoji;
      button.setAttribute('aria-label', `Açık kart: ${button.dataset.emoji}`);
      open.push(button);

      if (open.length < 2) return;

      moves += 1;
      movesEl.textContent = `${moves} hamle`;
      const [first, second] = open;

      if (first.dataset.emoji === second.dataset.emoji) {
        [first, second].forEach((card) => {
          card.classList.add('is-matched');
          card.disabled = true;
          card.setAttribute('aria-label', `Eşleşen kart: ${card.dataset.emoji}`);
        });
        open = [];
        matched += 1;
        feedbackEl.textContent = 'Eşleşti! 🎉';

        if (matched === pairs) {
          feedbackEl.textContent = '';
          resultScreen(host, game, {
            emoji: '🏆',
            heading: 'Tebrikler, kaşif!',
            text: `${moves} hamlede tüm eşleri buldun.`
          });
        }
      } else {
        busy = true;
        feedbackEl.textContent = 'Olmadı, tekrar dene. 🙈';
        window.setTimeout(() => {
          [first, second].forEach((card) => {
            card.classList.remove('is-flipped');
            card.textContent = '?';
            card.setAttribute('aria-label', 'Kapalı kart');
          });
          open = [];
          busy = false;
        }, 750);
      }
    }
  }

  /* ---------- motor: refleks ---------- */

  function startReaction(host, game) {
    const emoji = game.emoji || '⭐';
    const total = game.duration || 30;
    let score = 0;
    let left = total;
    let active = -1;
    let finished = false;
    let spawnTimer;
    let clockTimer;

    host.innerHTML = `
      <div class="reaction-bar">
        <span>⏱️ <b data-time>${total}</b> sn</span>
        <span>⭐ Puan: <b data-score>0</b></span>
      </div>
      <div class="reaction-grid" data-grid></div>
      <p class="game-feedback" data-feedback aria-live="polite">${emoji} beliren hücreye dokun!</p>
      <div class="quiz-next-wrap" data-actions></div>
    `;

    const grid = $('[data-grid]', host);
    const feedbackEl = $('[data-feedback]', host);
    const actionsEl = $('[data-actions]', host);
    const cells = [];

    for (let i = 0; i < 9; i += 1) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'reaction-cell';
      button.setAttribute('aria-label', 'Boş hücre');
      button.addEventListener('click', () => hit(i, button));
      grid.appendChild(button);
      cells.push(button);
    }

    function move() {
      if (active >= 0) {
        cells[active].textContent = '';
        cells[active].classList.remove('has-target');
        cells[active].setAttribute('aria-label', 'Boş hücre');
      }
      let next = randInt(0, 8);
      if (next === active) next = (next + 1) % 9;
      active = next;
      cells[active].textContent = emoji;
      cells[active].classList.add('has-target');
      cells[active].setAttribute('aria-label', `Hedef: ${emoji}`);
    }

    function hit(index, button) {
      if (finished || index !== active) return;
      score += 1;
      $('[data-score]', host).textContent = score;
      button.classList.add('is-hit');
      window.setTimeout(() => button.classList.remove('is-hit'), 200);
      move();
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(spawnTimer);
      clearInterval(clockTimer);
      if (active >= 0) {
        cells[active].textContent = '';
        cells[active].classList.remove('has-target');
      }
      cells.forEach((cell) => { cell.disabled = true; });
      feedbackEl.textContent = '';
      actionsEl.innerHTML = `
        <div class="game-result">
          <span class="result-emoji" aria-hidden="true">${score >= 20 ? '🏆' : '🌈'}</span>
          <h4>${score} puan!</h4>
          <p>${score >= 20 ? 'İnanılmaz hızlısın!' : score >= 10 ? 'Harika iş çıkardın!' : 'Güzel başlangıç, bir daha dene!'}</p>
          <div class="result-actions">
            <button class="btn btn-primary" type="button" data-replay>Tekrar oyna 🔁</button>
            <button class="btn btn-ghost" type="button" data-hub-close>Kapat</button>
          </div>
        </div>
      `;
      $('[data-replay]', actionsEl).addEventListener('click', () => openGame(game.id));
    }

    move();
    spawnTimer = setInterval(move, game.spawnMs || 950);
    clockTimer = setInterval(() => {
      left -= 1;
      $('[data-time]', host).textContent = left;
      if (left <= 0) finish();
    }, 1000);

    return () => {
      clearInterval(spawnTimer);
      clearInterval(clockTimer);
    };
  }

  /* ---------- motor: yılan ---------- */

  function startSnake(host, game) {
    const SIZE = 15;
    const CELL = 20;
    const canvasSize = SIZE * CELL;
    const stepMs = game.speed || 150;
    const foodEmoji = game.food || '🍎';
    let snake;
    let direction;
    let nextDirection;
    let food;
    let score;
    let over;
    let timer;

    host.innerHTML = `
      <div class="snake-top">
        <span>🐍 Skor: <b data-score>0</b></span>
        <span>Yön tuşları veya alttaki butonlar</span>
      </div>
      <div class="snake-wrap">
        <canvas width="${canvasSize}" height="${canvasSize}" aria-label="Yılan oyunu alanı" role="img"></canvas>
      </div>
      <div class="dpad" aria-label="Yön tuşları">
        <button type="button" data-dir="up" aria-label="Yukarı">▲</button>
        <button type="button" data-dir="left" aria-label="Sol">◀</button>
        <button type="button" data-dir="down" aria-label="Aşağı">▼</button>
        <button type="button" data-dir="right" aria-label="Sağ">▶</button>
      </div>
      <div class="quiz-next-wrap" data-actions></div>
    `;

    const canvas = $('canvas', host);
    const context = canvas.getContext('2d');
    const actionsEl = $('[data-actions]', host);

    const DIRECTIONS = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    };

    function roundRect(x, y, w, h, r) {
      context.beginPath();
      context.moveTo(x + r, y);
      context.arcTo(x + w, y, x + w, y + h, r);
      context.arcTo(x + w, y + h, x, y + h, r);
      context.arcTo(x, y + h, x, y, r);
      context.arcTo(x, y, x + w, y, r);
      context.closePath();
    }

    function placeFood() {
      do {
        food = { x: randInt(0, SIZE - 1), y: randInt(0, SIZE - 1) };
      } while (snake.some((part) => part.x === food.x && part.y === food.y));
    }

    function draw() {
      context.fillStyle = '#FFF9F0';
      context.fillRect(0, 0, canvasSize, canvasSize);

      for (let x = 0; x < SIZE; x += 1) {
        for (let y = 0; y < SIZE; y += 1) {
          if ((x + y) % 2 === 0) {
            context.fillStyle = 'rgba(58, 52, 84, .045)';
            context.fillRect(x * CELL, y * CELL, CELL, CELL);
          }
        }
      }

      context.font = '16px serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(foodEmoji, food.x * CELL + CELL / 2, food.y * CELL + CELL / 2);

      snake.forEach((part, index) => {
        context.fillStyle = index === 0 ? '#2E9C83' : '#7ED9C3';
        roundRect(part.x * CELL + 1.5, part.y * CELL + 1.5, CELL - 3, CELL - 3, 6);
        context.fill();
      });

      if (over) {
        context.fillStyle = 'rgba(58, 52, 84, .55)';
        context.fillRect(0, 0, canvasSize, canvasSize);
        context.fillStyle = '#fff';
        context.font = '600 22px Fredoka, sans-serif';
        context.fillText('Oyun bitti!', canvasSize / 2, canvasSize / 2);
      }
    }

    function setDirection(name) {
      const next = DIRECTIONS[name];
      if (!next) return;
      if (next.x === -direction.x && next.y === -direction.y) return;
      nextDirection = next;
    }

    function onKey(event) {
      const map = {
        ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
        w: 'up', s: 'down', a: 'left', d: 'right',
        W: 'up', S: 'down', A: 'left', D: 'right'
      };
      const name = map[event.key];
      if (!name) return;
      event.preventDefault();
      setDirection(name);
    }

    function endGame() {
      over = true;
      clearInterval(timer);
      draw();
      actionsEl.innerHTML = `
        <div class="game-result">
          <h4>Oyun bitti!</h4>
          <p>Skorun: ${score} 🍎</p>
          <div class="result-actions">
            <button class="btn btn-primary" type="button" data-replay>Tekrar oyna 🔁</button>
            <button class="btn btn-ghost" type="button" data-hub-close>Kapat</button>
          </div>
        </div>
      `;
      $('[data-replay]', actionsEl).addEventListener('click', () => openGame(game.id));
    }

    function step() {
      if (over) return;

      direction = nextDirection;
      const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
      const hitsWall = head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE;
      const hitsSelf = snake.some((part) => part.x === head.x && part.y === head.y);

      if (hitsWall || hitsSelf) {
        endGame();
        return;
      }

      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) {
        score += 1;
        $('[data-score]', host).textContent = score;
        placeFood();
      } else {
        snake.pop();
      }
      draw();
    }

    function reset() {
      snake = [{ x: 7, y: 7 }, { x: 6, y: 7 }, { x: 5, y: 7 }];
      direction = { x: 1, y: 0 };
      nextDirection = direction;
      score = 0;
      over = false;
      actionsEl.innerHTML = '';
      $('[data-score]', host).textContent = '0';
      placeFood();
      draw();
    }

    host.querySelectorAll('[data-dir]').forEach((button) => {
      button.addEventListener('click', () => setDirection(button.dataset.dir));
    });
    document.addEventListener('keydown', onKey);

    reset();
    timer = setInterval(step, stepMs);

    return () => {
      clearInterval(timer);
      document.removeEventListener('keydown', onKey);
    };
  }

  /* ---------- motor: XOX ---------- */

  function startTicTacToe(host) {
    const LINES = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    let board = Array(9).fill(null);
    let done = false;
    let wins = 0;
    let draws = 0;
    let losses = 0;

    host.innerHTML = `
      <div class="ttt-score">
        <span>Sen: <b data-wins>0</b></span>
        <span>Berabere: <b data-draws>0</b></span>
        <span>Bilgisayar: <b data-losses>0</b></span>
      </div>
      <div class="ttt-board" data-board aria-label="XOX tahtası"></div>
      <p class="game-feedback" data-feedback aria-live="polite">Sen X'sin, başla! ✕</p>
      <div class="quiz-next-wrap" data-actions></div>
    `;

    const boardEl = $('[data-board]', host);
    const feedbackEl = $('[data-feedback]', host);
    const actionsEl = $('[data-actions]', host);

    function winner() {
      for (const [a, b, c] of LINES) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
      }
      return board.every(Boolean) ? 'berabere' : null;
    }

    function render() {
      boardEl.innerHTML = board.map((value, i) => `
        <button class="ttt-cell${value === 'X' ? ' is-x' : value === 'O' ? ' is-o' : ''}" type="button" data-i="${i}"
          ${value || done ? 'disabled' : ''} aria-label="${value ? value : `Boş kare ${i + 1}`}">${value || ''}</button>
      `).join('');
      $$('.ttt-cell', boardEl).forEach((button) => {
        button.addEventListener('click', () => playerMove(Number(button.dataset.i)));
      });
    }

    function playerMove(index) {
      if (done || board[index]) return;
      board[index] = 'X';
      render();
      check();
      if (!done) computerMove();
    }

    function computerMove() {
      const empties = board.map((value, i) => (value ? null : i)).filter((i) => i !== null);
      let move = null;

      for (const i of empties) {
        board[i] = 'O';
        if (winner() === 'O') move = i;
        board[i] = null;
        if (move !== null) break;
      }

      if (move === null) {
        for (const i of empties) {
          board[i] = 'X';
          if (winner() === 'X') move = i;
          board[i] = null;
          if (move !== null) break;
        }
      }

      if (move === null && !board[4]) move = 4;

      if (move === null) {
        const corners = [0, 2, 6, 8].filter((i) => !board[i]);
        if (corners.length) move = pick(corners);
      }

      if (move === null) move = pick(empties);

      board[move] = 'O';
      render();
      check();
    }

    function check() {
      const result = winner();
      if (!result) return;

      done = true;
      if (result === 'X') {
        wins += 1;
        $('[data-wins]', host).textContent = wins;
        feedbackEl.textContent = 'Kazandın! 🎉';
      } else if (result === 'O') {
        losses += 1;
        $('[data-losses]', host).textContent = losses;
        feedbackEl.textContent = 'Bilgisayar kazandı. Bir daha dene! 🤖';
      } else {
        draws += 1;
        $('[data-draws]', host).textContent = draws;
        feedbackEl.textContent = 'Berabere! 🤝';
      }

      render();
      actionsEl.innerHTML = `<button class="btn btn-primary" type="button" data-new-round>Yeni tur 🔁</button>`;
      $('[data-new-round]', actionsEl).addEventListener('click', () => {
        board = Array(9).fill(null);
        done = false;
        feedbackEl.textContent = "Sen X'sin, başla! ✕";
        actionsEl.innerHTML = '';
        render();
      });
    }

    render();
  }

  /* ---------- motor: taş kağıt makas ---------- */

  function startRockPaperScissors(host) {
    const MOVES = [
      { id: 'tas', emoji: '✊', label: 'Taş', beats: 'makas' },
      { id: 'kagit', emoji: '✋', label: 'Kağıt', beats: 'tas' },
      { id: 'makas', emoji: '✌️', label: 'Makas', beats: 'kagit' }
    ];
    let wins = 0;
    let draws = 0;
    let losses = 0;

    host.innerHTML = `
      <div class="ttt-score">
        <span>Sen: <b data-wins>0</b></span>
        <span>Berabere: <b data-draws>0</b></span>
        <span>Bilgisayar: <b data-losses>0</b></span>
      </div>
      <div class="rps-arena">
        <div class="rps-side"><span class="rps-emoji" data-player aria-hidden="true">❔</span><span>Sen</span></div>
        <span class="rps-vs" aria-hidden="true">VS</span>
        <div class="rps-side"><span class="rps-emoji" data-cpu aria-hidden="true">❔</span><span>Bilgisayar</span></div>
      </div>
      <p class="game-feedback" data-feedback aria-live="polite">Birini seç!</p>
      <div class="rps-choices">
        ${MOVES.map((move) => `<button class="rps-choice" type="button" data-move="${move.id}"><span aria-hidden="true">${move.emoji}</span>${move.label}</button>`).join('')}
      </div>
    `;

    const feedbackEl = $('[data-feedback]', host);

    $$('[data-move]', host).forEach((button) => {
      button.addEventListener('click', () => {
        const player = MOVES.find((move) => move.id === button.dataset.move);
        const computer = pick(MOVES);

        $('[data-player]', host).textContent = player.emoji;
        $('[data-cpu]', host).textContent = computer.emoji;

        if (player.id === computer.id) {
          draws += 1;
          feedbackEl.textContent = 'Berabere! 🤝';
        } else if (player.beats === computer.id) {
          wins += 1;
          feedbackEl.textContent = 'Kazandın! 🎉';
        } else {
          losses += 1;
          feedbackEl.textContent = 'Bilgisayar kazandı. Bir daha! 🤖';
        }

        $('[data-wins]', host).textContent = wins;
        $('[data-draws]', host).textContent = draws;
        $('[data-losses]', host).textContent = losses;
      });
    });
  }

  /* ---------- motor: Simon ---------- */

  function startSimon(host, game) {
    const pads = [
      { emoji: '🌿', name: 'Yeşil', cls: 'pad-mint' },
      { emoji: '💧', name: 'Mavi', cls: 'pad-sky' },
      { emoji: '🍑', name: 'Turuncu', cls: 'pad-peach' },
      { emoji: '🍇', name: 'Mor', cls: 'pad-lav' }
    ];
    const timers = [];
    let sequence = [];
    let step = 0;
    let round = 0;
    let playing = true;
    let best = 0;

    host.innerHTML = `
      <div class="simon-info">
        <span>Tur: <b data-round>0</b></span>
        <span>Rekor: <b data-best>0</b></span>
      </div>
      <div class="simon-grid" data-grid>
        ${pads.map((pad, i) => `<button class="simon-pad ${pad.cls}" type="button" data-pad="${i}" aria-label="${pad.name} düğmesi"><span aria-hidden="true">${pad.emoji}</span></button>`).join('')}
      </div>
      <p class="game-feedback" data-feedback aria-live="polite">Diziyi izle, sonra tekrarla!</p>
      <div class="quiz-next-wrap" data-actions></div>
    `;

    const padsEls = $$('.simon-pad', host);
    const feedbackEl = $('[data-feedback]', host);
    const actionsEl = $('[data-actions]', host);

    function flash(index, duration = 320) {
      const pad = padsEls[index];
      pad.classList.add('is-lit');
      timers.push(window.setTimeout(() => pad.classList.remove('is-lit'), duration));
    }

    function playSequence() {
      playing = true;
      step = 0;
      feedbackEl.textContent = 'İzle… 👀';
      sequence.forEach((padIndex, i) => {
        timers.push(window.setTimeout(() => flash(padIndex, 420), 500 + i * 700));
      });
      timers.push(window.setTimeout(() => {
        playing = false;
        feedbackEl.textContent = 'Sıra sende!';
      }, 500 + sequence.length * 700));
    }

    function nextRound() {
      round += 1;
      $('[data-round]', host).textContent = round;
      sequence.push(randInt(0, pads.length - 1));
      playSequence();
    }

    function fail() {
      playing = true;
      const completed = round - 1;
      if (completed > best) {
        best = completed;
        $('[data-best]', host).textContent = best;
      }
      feedbackEl.textContent = 'Olsun! Diziyi kaçırdın. 🙈';
      actionsEl.innerHTML = `
        <div class="game-result">
          <h4>${completed} tur tamamladın!</h4>
          <p>${completed >= 5 ? 'Harika bir hafızan var!' : 'Her seferinde daha da iyi olacaksın!'}</p>
          <div class="result-actions">
            <button class="btn btn-primary" type="button" data-replay>Tekrar oyna 🔁</button>
            <button class="btn btn-ghost" type="button" data-hub-close>Kapat</button>
          </div>
        </div>
      `;
      $('[data-replay]', actionsEl).addEventListener('click', () => openGame(game.id));
    }

    padsEls.forEach((pad, index) => {
      pad.addEventListener('click', () => {
        if (playing) return;
        flash(index, 220);

        if (index !== sequence[step]) {
          fail();
          return;
        }

        step += 1;
        if (step === sequence.length) {
          playing = true;
          feedbackEl.textContent = 'Harika! Bir sonraki tur… ✨';
          timers.push(window.setTimeout(nextRound, 900));
        }
      });
    });

    nextRound();

    return () => timers.forEach((id) => clearTimeout(id));
  }

  /* ---------- motor: matematik sprint ---------- */

  function startMathSprint(host, game) {
    const DURATION = 45;
    let score = 0;
    let left = DURATION;
    let finished = false;
    let timer;

    host.innerHTML = `
      <div class="reaction-bar">
        <span>⏱️ <b data-time>${DURATION}</b> sn</span>
        <span>✅ Puan: <b data-score>0</b></span>
      </div>
      <p class="math-question" data-q></p>
      <div class="quiz-answers math-answers" data-answers></div>
      <p class="game-feedback" data-feedback aria-live="polite">Hızlı ol, doğru cevabı seç!</p>
      <div class="quiz-next-wrap" data-actions></div>
    `;

    const answersEl = $('[data-answers]', host);
    const feedbackEl = $('[data-feedback]', host);

    function newQuestion() {
      const big = randInt(1, 12);
      const small = randInt(1, 12);
      const plus = Math.random() < 0.5;
      const answer = plus ? big + small : Math.abs(big - small);
      const shownA = plus ? big : Math.max(big, small);
      const shownB = plus ? small : Math.min(big, small);

      $('[data-q]', host).textContent = `${shownA} ${plus ? '+' : '−'} ${shownB} = ?`;

      const wrongs = new Set();
      while (wrongs.size < 3) {
        const n = answer + randInt(-5, 5);
        if (n >= 0 && n !== answer) wrongs.add(n);
      }

      answersEl.innerHTML = '';
      shuffle([answer, ...wrongs]).forEach((n) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'answer-btn';
        button.textContent = n;
        button.addEventListener('click', () => {
          if (finished) return;
          if (n === answer) {
            score += 1;
            $('[data-score]', host).textContent = score;
            feedbackEl.textContent = pick(['Doğru! 🎉', 'Süper! 🌟', 'Bravo! 👏']);
          } else {
            feedbackEl.textContent = `Olsun! Doğru cevap: ${answer} 💡`;
          }
          newQuestion();
        });
        answersEl.appendChild(button);
      });
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      $('[data-actions]', host).innerHTML = `
        <div class="game-result">
          <span class="result-emoji" aria-hidden="true">🏁</span>
          <h4>${score} puan!</h4>
          <p>${score >= 15 ? 'Matematik ustasısın!' : score >= 8 ? 'Çok iyiydin!' : 'Güzel başlangıç, bir daha dene!'}</p>
          <div class="result-actions">
            <button class="btn btn-primary" type="button" data-replay>Tekrar oyna 🔁</button>
            <button class="btn btn-ghost" type="button" data-hub-close>Kapat</button>
          </div>
        </div>
      `;
      $('[data-replay]', host).addEventListener('click', () => openGame(game.id));
      $$('button', answersEl).forEach((button) => { button.disabled = true; });
      feedbackEl.textContent = '';
    }

    timer = setInterval(() => {
      left -= 1;
      $('[data-time]', host).textContent = left;
      if (left <= 0) finish();
    }, 1000);

    newQuestion();

    return () => clearInterval(timer);
  }

  /* ---------- motor: kaydırmalı bulmaca ---------- */

  function startSlidingPuzzle(host, game) {
    const size = game.size || 3;
    const cellCount = size * size;
    let tiles = Array.from({ length: cellCount }, (_, i) => (i + 1) % cellCount);
    let moves = 0;
    let solved = false;

    host.innerHTML = `
      <div class="puzzle-info">
        <span>Hamle: <b data-moves>0</b></span>
        <span>Boş kareyi kaydırarak 1’den ${cellCount - 1}’e sırala</span>
      </div>
      <div class="puzzle-grid" data-grid style="grid-template-columns:repeat(${size}, 1fr); max-width:${size === 4 ? 340 : 300}px"></div>
      <p class="game-feedback" data-feedback aria-live="polite">Hadi başlayalım! 🧮</p>
      <div class="quiz-next-wrap" data-actions></div>
    `;

    const grid = $('[data-grid]', host);
    const feedbackEl = $('[data-feedback]', host);
    const actionsEl = $('[data-actions]', host);

    function neighbors(index) {
      const row = Math.floor(index / size);
      const col = index % size;
      return [[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]]
        .filter(([r, c]) => r >= 0 && r < size && c >= 0 && c < size)
        .map(([r, c]) => r * size + c);
    }

    function isSolved() {
      return tiles.slice(0, cellCount - 1).every((value, i) => value === i + 1);
    }

    function scramble() {
      for (let k = 0; k < cellCount * 10; k += 1) {
        const blank = tiles.indexOf(0);
        const swap = pick(neighbors(blank));
        [tiles[blank], tiles[swap]] = [tiles[swap], tiles[blank]];
      }
      if (isSolved()) scramble();
    }

    function render() {
      grid.innerHTML = tiles.map((value, i) => (value === 0
        ? '<span class="puzzle-blank" aria-hidden="true"></span>'
        : `<button class="puzzle-tile" type="button" data-i="${i}" aria-label="${value} numaralı kare">${value}</button>`)).join('');

      $$('.puzzle-tile', grid).forEach((button) => {
        button.addEventListener('click', () => move(Number(button.dataset.i)));
      });
    }

    function move(index) {
      if (solved) return;
      const blank = tiles.indexOf(0);
      if (!neighbors(blank).includes(index)) return;

      [tiles[index], tiles[blank]] = [tiles[blank], tiles[index]];
      moves += 1;
      $('[data-moves]', host).textContent = moves;
      render();

      if (isSolved()) {
        solved = true;
        feedbackEl.textContent = 'Tamamladın! 🎉';
        actionsEl.innerHTML = `
          <div class="game-result">
            <span class="result-emoji" aria-hidden="true">🏆</span>
            <h4>${moves} hamlede bitirdin!</h4>
            <p>Harika bir bulmaca çözücüsün.</p>
            <div class="result-actions">
              <button class="btn btn-primary" type="button" data-replay>Tekrar oyna 🔁</button>
              <button class="btn btn-ghost" type="button" data-hub-close>Kapat</button>
            </div>
          </div>
        `;
        $('[data-replay]', actionsEl).addEventListener('click', () => openGame(game.id));
      }
    }

    scramble();
    render();
  }

  /* ---------- motor: platform macerası ---------- */

  function startPlatformer(host, game) {
    host.innerHTML = `
      <div class="reaction-bar">
        <span>🏆 Skor: <b data-score>0</b></span>
        <span>Boşluk veya dokun: zıpla</span>
      </div>
      <div class="runner-wrap">
        <canvas width="640" height="320" aria-label="Platform oyunu alanı" role="img"></canvas>
      </div>
      <div class="runner-actions">
        <button class="btn btn-primary" type="button" data-jump>Zıpla! ⬆️</button>
      </div>
      <div class="quiz-next-wrap" data-actions></div>
    `;

    const canvas = $('canvas', host);
    const ctx = canvas.getContext('2d');
    const scoreEl = $('[data-score]', host);
    const actionsEl = $('[data-actions]', host);

    const GROUND = 268;
    const GRAVITY = 0.65;
    const JUMP = -12.5;
    const player = { x: 88, y: GROUND - 46, w: 42, h: 46, vy: 0, onGround: true };
    const clouds = [{ x: 120, y: 64 }, { x: 380, y: 100 }, { x: 520, y: 46 }];
    let obstacles = [];
    let score = 0;
    let frame = 0;
    let speed = 5;
    let over = false;
    let rafId = null;

    function jump() {
      if (over || !player.onGround) return;
      player.vy = JUMP;
      player.onGround = false;
    }

    function onKey(event) {
      if (event.code === 'Space' || event.key === 'ArrowUp' || event.key === 'w' || event.key === 'W') {
        event.preventDefault();
        jump();
      }
    }

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function draw() {
      ctx.clearRect(0, 0, 640, 320);
      ctx.fillStyle = '#EAF4FF';
      ctx.fillRect(0, 0, 640, 320);

      ctx.font = '34px serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('☀️', 560, 58);

      ctx.font = '30px serif';
      clouds.forEach((cloud) => ctx.fillText('☁️', cloud.x, cloud.y));

      ctx.fillStyle = '#CFF3EA';
      ctx.fillRect(0, GROUND, 640, 320 - GROUND);
      ctx.fillStyle = '#7ED9C3';
      ctx.fillRect(0, GROUND, 640, 10);

      ctx.font = '26px serif';
      for (let x = 20; x < 640; x += 90) ctx.fillText('🌱', x, GROUND + 26);

      ctx.font = '32px serif';
      obstacles.forEach((obstacle) => ctx.fillText(obstacle.emoji, obstacle.x, GROUND - 4));

      roundRect(player.x, player.y, player.w, player.h, 14);
      ctx.fillStyle = '#7ED9C3';
      ctx.fill();

      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(player.x + 14, player.y + 16, 6, 0, Math.PI * 2);
      ctx.arc(player.x + 29, player.y + 16, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#3A3454';
      ctx.beginPath();
      ctx.arc(player.x + 15, player.y + 17, 3, 0, Math.PI * 2);
      ctx.arc(player.x + 30, player.y + 17, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#3A3454';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(player.x + 21, player.y + 28, 7, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }

    function finish() {
      over = true;
      cancelAnimationFrame(rafId);
      draw();
      actionsEl.innerHTML = `
        <div class="game-result">
          <span class="result-emoji" aria-hidden="true">${score >= 40 ? '🏆' : '🌈'}</span>
          <h4>Skorun: ${score}</h4>
          <p>${score >= 40 ? 'Harika koştun!' : 'Güzel! Bir daha deneyip rekor kır!'}</p>
          <div class="result-actions">
            <button class="btn btn-primary" type="button" data-replay>Tekrar oyna 🔁</button>
            <button class="btn btn-ghost" type="button" data-hub-close>Kapat</button>
          </div>
        </div>
      `;
      $('[data-replay]', actionsEl).addEventListener('click', () => openGame(game.id));
    }

    function loop() {
      if (over) return;
      frame += 1;

      player.vy += GRAVITY;
      player.y += player.vy;
      if (player.y >= GROUND - player.h) {
        player.y = GROUND - player.h;
        player.vy = 0;
        player.onGround = true;
      }

      if (frame % Math.max(55, 92 - Math.floor(score / 6) * 3) === 0) {
        obstacles.push({ x: 660, w: 30, h: randInt(30, 48), emoji: pick(['🌵', '🪨', '🌳', '🍄']) });
      }

      obstacles.forEach((obstacle) => { obstacle.x -= speed; });
      obstacles = obstacles.filter((obstacle) => obstacle.x > -60);

      if (frame % 6 === 0) {
        score += 1;
        scoreEl.textContent = score;
      }

      speed = 5 + Math.min(4, Math.floor(score / 30));

      const hit = obstacles.some((obstacle) => (
        player.x + player.w - 8 > obstacle.x &&
        player.x + 8 < obstacle.x + obstacle.w &&
        player.y + player.h > GROUND - obstacle.h
      ));

      if (hit) {
        finish();
        return;
      }

      draw();
      rafId = requestAnimationFrame(loop);
    }

    document.addEventListener('keydown', onKey);
    $('[data-jump]', host).addEventListener('click', jump);
    canvas.addEventListener('pointerdown', jump);
    draw();
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', onKey);
    };
  }

  /* ---------- motor: blok sanatı ---------- */

  const BLOCK_COLORS = { r: '#FF6B6B', y: '#FFD66B', b: '#8EC9FF', g: '#7ED9C3', p: '#FFB7A5', o: '#FF9F43', v: '#C9B6FF', n: '#B08968', k: '#3A3454' };

  const BLOCK_PATTERNS = [
    {
      name: 'Kalp',
      rows: [
        '........',
        '.rr..rr.',
        'rrrrrrrr',
        'rrrrrrrr',
        '.rrrrrr.',
        '..rrrr..',
        '...rr...',
        '........'
      ]
    },
    {
      name: 'Ev',
      rows: [
        '........',
        '...rr...',
        '..rrrr..',
        '.rrrrrr.',
        'rrrrrrrr',
        '..yyyy..',
        '..y..y..',
        '..yyyy..'
      ]
    },
    {
      name: 'Çiçek',
      rows: [
        '..p.p...',
        '.ppppp..',
        '..pyp...',
        '.ppppp..',
        '..p.p...',
        '...g....',
        '..ggg...',
        '...g....'
      ]
    },
    {
      name: 'Balık',
      rows: [
        '........',
        '...bbb..',
        '.bbbbbb.',
        'bbbkbbbb',
        '.bbbbbb.',
        '...bbb..',
        '........',
        '........'
      ]
    },
    {
      name: 'Gülümseme',
      rows: [
        '........',
        '..yyyy..',
        '.yyyyyy.',
        '.ykyyky.',
        '.yyyyyy.',
        '.yy..yy.',
        '..yyyy..',
        '........'
      ]
    },
    {
      name: 'Araba',
      rows: [
        '........',
        '........',
        '..rrrr..',
        '.rrrrrr.',
        'rrrrrrrr',
        '.r....r.',
        '.kk..kk.',
        '........'
      ]
    }
  ];

  function startBlockArt(host, game) {
    let pattern = pick(BLOCK_PATTERNS);
    let target = [];
    let palette = [];
    let selected = '';
    let user = Array(64).fill('');
    let moves = 0;
    let completed = false;

    host.innerHTML = `
      <div class="block-info">
        <span>Desen: <b data-name></b></span>
        <span>Hamle: <b data-moves>0</b></span>
      </div>
      <div class="block-grid" data-grid></div>
      <div class="block-palette" data-palette role="group" aria-label="Renk seç"></div>
      <div class="story-actions">
        <button class="btn btn-ghost" type="button" data-clear>Temizle 🧽</button>
        <button class="btn btn-ghost" type="button" data-new>Başka desen 🔁</button>
      </div>
      <p class="game-feedback" data-feedback aria-live="polite">Hücrelere dokunarak deseni tamamla!</p>
      <div class="quiz-next-wrap" data-actions></div>
    `;

    const grid = $('[data-grid]', host);
    const paletteEl = $('[data-palette]', host);
    const feedbackEl = $('[data-feedback]', host);
    const actionsEl = $('[data-actions]', host);

    function renderPalette() {
      paletteEl.innerHTML = palette.map((color) => `
        <button class="block-swatch${color === selected ? ' is-active' : ''}" type="button" data-color="${color}" style="background:${color}" aria-label="Renk seç" aria-pressed="${color === selected}"></button>
      `).join('') + `
        <button class="block-swatch block-eraser${selected === '' ? ' is-active' : ''}" type="button" data-color="" aria-label="Silgi" aria-pressed="${selected === ''}">🧽</button>
      `;
    }

    function renderGrid() {
      grid.innerHTML = user.map((color, i) => {
        const targetColor = target[i];
        return `<button class="block-cell${color ? ' is-filled' : ''}" type="button" data-i="${i}" style="${color ? `background:${color}` : ''}" aria-label="${targetColor ? 'Hedef renkli kare' : 'Boş kare'} ${i + 1}">
          ${!color && targetColor ? `<span class="block-target" style="background:${targetColor}"></span>` : ''}
        </button>`;
      }).join('');
    }

    function check() {
      if (completed) return;
      const complete = target.every((color, i) => !color || user[i] === color);
      if (!complete) return;

      completed = true;
      feedbackEl.textContent = '🎉 Harika! Deseni tamamladın!';
      actionsEl.innerHTML = `
        <div class="result-actions">
          <button class="btn btn-primary" type="button" data-next>Yeni desen 🎨</button>
          <button class="btn btn-ghost" type="button" data-hub-close>Kapat</button>
        </div>
      `;
      $('[data-next]', actionsEl).addEventListener('click', () => {
        const next = pick(BLOCK_PATTERNS.filter((item) => item.name !== pattern.name));
        loadPattern(next);
      });
    }

    function paint(index) {
      if (user[index] === selected) return;
      user[index] = selected;
      moves += 1;
      $('[data-moves]', host).textContent = moves;
      renderGrid();
      check();
    }

    function loadPattern(next) {
      pattern = next;
      const chars = pattern.rows.join('').padEnd(64, '.').slice(0, 64).split('');
      target = chars.map((char) => BLOCK_COLORS[char] || '');
      palette = [...new Set(chars.filter((char) => BLOCK_COLORS[char]).map((char) => BLOCK_COLORS[char]))];
      selected = palette[0] || '';
      user = Array(64).fill('');
      moves = 0;
      completed = false;
      $('[data-name]', host).textContent = pattern.name;
      $('[data-moves]', host).textContent = '0';
      feedbackEl.textContent = 'Hücrelere dokunarak deseni tamamla!';
      actionsEl.innerHTML = '';
      renderPalette();
      renderGrid();
    }

    grid.addEventListener('click', (event) => {
      const cell = event.target.closest('[data-i]');
      if (cell) paint(Number(cell.dataset.i));
    });

    paletteEl.addEventListener('click', (event) => {
      const swatch = event.target.closest('[data-color]');
      if (!swatch) return;
      selected = swatch.dataset.color;
      renderPalette();
    });

    $('[data-clear]', host).addEventListener('click', () => {
      user = Array(64).fill('');
      moves = 0;
      completed = false;
      $('[data-moves]', host).textContent = '0';
      feedbackEl.textContent = 'Temiz sayfa! Yeniden dene. ✨';
      actionsEl.innerHTML = '';
      renderGrid();
    });

    $('[data-new]', host).addEventListener('click', () => loadPattern(pick(BLOCK_PATTERNS)));

    loadPattern(pattern);
  }

  /* ---------- motor: müzik kutusu ---------- */

  function startMusic(host) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const timers = [];
    let audio = null;

    const notes = [
      { label: 'Do', freq: 261.63, cls: 'note-red' },
      { label: 'Re', freq: 293.66, cls: 'note-orange' },
      { label: 'Mi', freq: 329.63, cls: 'note-yellow' },
      { label: 'Fa', freq: 349.23, cls: 'note-green' },
      { label: 'Sol', freq: 392.0, cls: 'note-mint' },
      { label: 'La', freq: 440.0, cls: 'note-blue' },
      { label: 'Si', freq: 493.88, cls: 'note-lav' },
      { label: 'Do²', freq: 523.25, cls: 'note-pink' }
    ];

    const melodies = [
      { name: 'Merdiven', icon: '🪜', notes: [0, 1, 2, 3, 4, 5, 6, 7] },
      { name: 'Küçük Yıldız', icon: '⭐', notes: [0, 0, 4, 4, 5, 5, 4] },
      { name: 'Neşeli Gün', icon: '🎉', notes: [2, 2, 3, 4, 4, 3, 2, 0] }
    ];

    host.innerHTML = `
      <p class="prompt-label">Renkli tuşlara dokun, müzik çalsın!</p>
      <div class="piano" data-piano></div>
      <div class="melody-row" data-melodies></div>
      <p class="game-feedback" data-feedback aria-live="polite">Kendi şarkını çal! 🎶</p>
    `;

    const piano = $('[data-piano]', host);
    const melodiesEl = $('[data-melodies]', host);
    const feedbackEl = $('[data-feedback]', host);

    piano.innerHTML = notes.map((note, i) => `<button class="piano-key ${note.cls}" type="button" data-note="${i}" aria-label="${note.label} notası">${note.label}</button>`).join('');
    melodiesEl.innerHTML = melodies.map((melody, i) => `<button class="btn btn-ghost" type="button" data-melody="${i}">${melody.icon} ${melody.name}</button>`).join('');

    function ensureAudio() {
      if (!AudioContextClass) return null;
      if (!audio) audio = new AudioContextClass();
      if (audio.state === 'suspended') audio.resume();
      return audio;
    }

    function playNote(freq, when = 0, duration = 0.4) {
      const ctx = ensureAudio();
      if (!ctx) return;

      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + when;

      oscillator.type = 'triangle';
      oscillator.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.45, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.05);
    }

    function flashPad(index) {
      const pad = $(`[data-note="${index}"]`, piano);
      if (!pad) return;
      pad.classList.add('is-playing');
      timers.push(window.setTimeout(() => pad.classList.remove('is-playing'), 260));
    }

    piano.addEventListener('click', (event) => {
      const key = event.target.closest('[data-note]');
      if (!key) return;
      const index = Number(key.dataset.note);
      playNote(notes[index].freq);
      flashPad(index);
      feedbackEl.textContent = `${notes[index].label} 🎵`;
    });

    melodiesEl.addEventListener('click', (event) => {
      const button = event.target.closest('[data-melody]');
      if (!button) return;
      const melody = melodies[Number(button.dataset.melody)];
      feedbackEl.textContent = `${melody.name} çalınıyor… 🎶`;
      melody.notes.forEach((noteIndex, i) => {
        playNote(notes[noteIndex].freq, i * 0.38);
        timers.push(window.setTimeout(() => flashPad(noteIndex), i * 380));
      });
    });

    return () => {
      timers.forEach((id) => clearTimeout(id));
      if (audio) audio.close();
    };
  }

  /* ---------- motor: labirent ---------- */

  function startMaze(host, game) {
    const N = 11;
    const grid = Array.from({ length: N }, () => Array(N).fill(1));
    const stack = [[1, 1]];
    grid[1][1] = 0;

    while (stack.length) {
      const [r, c] = stack[stack.length - 1];
      const dirs = shuffle([[0, 2], [0, -2], [2, 0], [-2, 0]]).filter(([dr, dc]) => {
        const nr = r + dr;
        const nc = c + dc;
        return nr > 0 && nr < N - 1 && nc > 0 && nc < N - 1 && grid[nr][nc] === 1;
      });

      if (!dirs.length) {
        stack.pop();
        continue;
      }

      const [dr, dc] = dirs[0];
      grid[r + dr][c + dc] = 0;
      grid[r + dr / 2][c + dc / 2] = 0;
      stack.push([r + dr, c + dc]);
    }

    const goal = { r: N - 2, c: N - 2 };
    let player = { r: 1, c: 1 };
    let moves = 0;
    let done = false;

    host.innerHTML = `
      <div class="puzzle-info">
        <span>Hamle: <b data-moves>0</b></span>
        <span>Yıldıza ulaş ⭐</span>
      </div>
      <div class="maze-grid" data-grid style="grid-template-columns:repeat(${N}, 1fr)"></div>
      <div class="dpad" aria-label="Yön tuşları">
        <button type="button" data-dir="up" aria-label="Yukarı">▲</button>
        <button type="button" data-dir="left" aria-label="Sol">◀</button>
        <button type="button" data-dir="down" aria-label="Aşağı">▼</button>
        <button type="button" data-dir="right" aria-label="Sağ">▶</button>
      </div>
      <p class="game-feedback" data-feedback aria-live="polite">Duvarlara çarpmadan yıldıza ulaş!</p>
      <div class="quiz-next-wrap" data-actions></div>
    `;

    const gridEl = $('[data-grid]', host);
    const feedbackEl = $('[data-feedback]', host);
    const actionsEl = $('[data-actions]', host);

    function render() {
      gridEl.innerHTML = grid.map((row, r) => row.map((cell, c) => {
        const classes = ['maze-cell', cell === 1 ? 'is-wall' : 'is-path'];
        let content = '';
        if (r === player.r && c === player.c) {
          classes.push('is-player');
          content = '🐻';
        } else if (r === goal.r && c === goal.c) {
          classes.push('is-goal');
          content = '⭐';
        }
        return `<span class="${classes.join(' ')}">${content}</span>`;
      }).join('')).join('');
    }

    function finish() {
      done = true;
      feedbackEl.textContent = '🎉 Yıldıza ulaştın!';
      actionsEl.innerHTML = `
        <div class="game-result">
          <h4>${moves} hamlede bitirdin!</h4>
          <p>Labirent ustası mısın ne? 🌀</p>
          <div class="result-actions">
            <button class="btn btn-primary" type="button" data-replay>Tekrar oyna 🔁</button>
            <button class="btn btn-ghost" type="button" data-hub-close>Kapat</button>
          </div>
        </div>
      `;
      $('[data-replay]', actionsEl).addEventListener('click', () => openGame(game.id));
    }

    function move(dr, dc) {
      if (done) return;
      const nr = player.r + dr;
      const nc = player.c + dc;
      if (nr < 0 || nc < 0 || nr >= N || nc >= N || grid[nr][nc] === 1) return;
      player = { r: nr, c: nc };
      moves += 1;
      $('[data-moves]', host).textContent = moves;
      render();
      if (nr === goal.r && nc === goal.c) finish();
    }

    const onKey = (event) => {
      const map = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
      const dir = map[event.key];
      if (!dir) return;
      event.preventDefault();
      move(...dir);
    };

    document.addEventListener('keydown', onKey);
    host.querySelectorAll('[data-dir]').forEach((button) => {
      button.addEventListener('click', () => {
        const dir = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] }[button.dataset.dir];
        move(...dir);
      });
    });

    render();

    return () => document.removeEventListener('keydown', onKey);
  }

  /* ---------- motor: 2048 ---------- */

  function start2048(host, game) {
    let grid = Array.from({ length: 4 }, () => Array(4).fill(0));
    let score = 0;
    let over = false;
    let won = false;

    host.innerHTML = `
      <div class="reaction-bar">
        <span>🏆 Puan: <b data-score>0</b></span>
        <span>Ok tuşları, kaydır veya alttaki butonlar</span>
      </div>
      <div class="grid2048" data-grid></div>
      <div class="dpad" aria-label="Yön tuşları">
        <button type="button" data-dir="up" aria-label="Yukarı">▲</button>
        <button type="button" data-dir="left" aria-label="Sol">◀</button>
        <button type="button" data-dir="down" aria-label="Aşağı">▼</button>
        <button type="button" data-dir="right" aria-label="Sağ">▶</button>
      </div>
      <p class="game-feedback" data-feedback aria-live="polite">Aynı sayıları birleştir!</p>
      <div class="quiz-next-wrap" data-actions></div>
    `;

    const gridEl = $('[data-grid]', host);
    const scoreEl = $('[data-score]', host);
    const feedbackEl = $('[data-feedback]', host);
    const actionsEl = $('[data-actions]', host);

    const TILE_COLORS = { 2: '#EEE4DA', 4: '#EDE0C8', 8: '#F2B179', 16: '#F59563', 32: '#F67C5F', 64: '#F65E3B', 128: '#EDCF72', 256: '#EDCC61', 512: '#EDC850', 1024: '#EDC53F', 2048: '#EDC22E' };

    function spawn() {
      const empty = [];
      grid.forEach((row, r) => row.forEach((value, c) => { if (!value) empty.push([r, c]); }));
      if (!empty.length) return;
      const [r, c] = pick(empty);
      grid[r][c] = Math.random() < 0.9 ? 2 : 4;
    }

    function slide(row) {
      const numbers = row.filter(Boolean);
      const result = [];
      for (let i = 0; i < numbers.length; i += 1) {
        if (numbers[i] === numbers[i + 1]) {
          const merged = numbers[i] * 2;
          result.push(merged);
          score += merged;
          i += 1;
        } else {
          result.push(numbers[i]);
        }
      }
      while (result.length < 4) result.push(0);
      return result;
    }

    const transpose = (matrix) => matrix[0].map((_, c) => matrix.map((row) => row[c]));

    function render() {
      gridEl.innerHTML = grid.map((row) => row.map((value) => {
        if (!value) return '<span class="tile2048 tile-empty" aria-hidden="true"></span>';
        const color = TILE_COLORS[value] || '#3A3454';
        const textColor = value <= 4 ? '#3A3454' : '#fff';
        const small = value >= 1000 ? 'font-size:.95rem;' : value >= 100 ? 'font-size:1.15rem;' : '';
        return `<span class="tile2048" style="background:${color};color:${textColor};${small}">${value}</span>`;
      }).join('')).join('');
      scoreEl.textContent = score;
    }

    function canMove() {
      if (grid.some((row) => row.includes(0))) return true;
      for (let r = 0; r < 4; r += 1) {
        for (let c = 0; c < 4; c += 1) {
          const value = grid[r][c];
          if (c < 3 && grid[r][c + 1] === value) return true;
          if (r < 3 && grid[r + 1][c] === value) return true;
        }
      }
      return false;
    }

    function finish() {
      over = true;
      feedbackEl.textContent = 'Hamle kalmadı!';
      actionsEl.innerHTML = `
        <div class="game-result">
          <span class="result-emoji" aria-hidden="true">${score >= 1000 ? '🏆' : '🌈'}</span>
          <h4>Puan: ${score}</h4>
          <p>${score >= 1000 ? 'Muhteşem bir birleştirici!' : 'Güzel oyun! Bir daha dene!'}</p>
          <div class="result-actions">
            <button class="btn btn-primary" type="button" data-replay>Tekrar oyna 🔁</button>
            <button class="btn btn-ghost" type="button" data-hub-close>Kapat</button>
          </div>
        </div>
      `;
      $('[data-replay]', actionsEl).addEventListener('click', () => openGame(game.id));
    }

    function move(direction) {
      if (over) return;
      const before = JSON.stringify(grid);

      if (direction === 'left') grid = grid.map(slide);
      else if (direction === 'right') grid = grid.map((row) => slide([...row].reverse()).reverse());
      else if (direction === 'up') grid = transpose(transpose(grid).map(slide));
      else if (direction === 'down') grid = transpose(transpose(grid).map((row) => slide([...row].reverse()).reverse()));

      if (JSON.stringify(grid) === before) return;

      spawn();
      render();

      if (!won && grid.flat().includes(2048)) {
        won = true;
        feedbackEl.textContent = '🎉 2048! Harikasın, devam edebilirsin!';
      }

      if (!canMove()) finish();
    }

    const onKey = (event) => {
      const map = {
        ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
        w: 'up', s: 'down', a: 'left', d: 'right',
        W: 'up', S: 'down', A: 'left', D: 'right'
      };
      const direction = map[event.key];
      if (!direction) return;
      event.preventDefault();
      move(direction);
    };

    document.addEventListener('keydown', onKey);

    host.querySelectorAll('[data-dir]').forEach((button) => {
      button.addEventListener('click', () => move(button.dataset.dir));
    });

    let touchStart = null;
    gridEl.addEventListener('touchstart', (event) => {
      const touch = event.changedTouches[0];
      touchStart = { x: touch.clientX, y: touch.clientY };
    }, { passive: true });
    gridEl.addEventListener('touchend', (event) => {
      if (!touchStart) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStart.x;
      const dy = touch.clientY - touchStart.y;
      touchStart = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
    }, { passive: true });

    spawn();
    spawn();
    render();

    return () => document.removeEventListener('keydown', onKey);
  }

  /* ---------- motor kayıtları ---------- */

  const ENGINES = {
    quiz: startQuiz,
    memory: startMemory,
    reaction: startReaction,
    snake: startSnake,
    ttt: startTicTacToe,
    rps: startRockPaperScissors,
    simon: startSimon,
    math: startMathSprint,
    puzzle: startSlidingPuzzle,
    platform: startPlatformer,
    blockArt: startBlockArt,
    music: startMusic,
    maze: startMaze,
    g2048: start2048
  };

  /* ---------- başlat ---------- */

  renderFilters();
  renderGrid();
})();
