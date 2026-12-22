/* ============================================================
   53Studios · games.js
   Oynanabilir mini oyunlar.
   ============================================================ */

(() => {
  'use strict';

  /* ---------- yardımcılar ---------- */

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
  const emojiRow = (items) => items.map((item) => `<span>${item}</span>`).join('');

  /* ---------- oyun penceresi ---------- */

  const modal = document.getElementById('game-modal');
  const modalTitle = document.getElementById('game-title');
  const modalIcon = document.getElementById('game-icon');
  const modalClose = document.getElementById('game-close');
  const gameBody = document.getElementById('game-body');

  let lastFocused = null;
  let activeGameId = null;

  function openGame(id) {
    const game = GAMES[id];
    if (!game || !modal) return;

    activeGameId = id;
    lastFocused = document.activeElement;
    modalTitle.textContent = game.title;
    modalIcon.textContent = game.icon;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalClose.focus();
    game.start();
  }

  function closeGame() {
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    document.body.classList.remove('modal-open');
    gameBody.innerHTML = '';
    activeGameId = null;

    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  if (modal) {
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-game]');
      if (trigger) openGame(trigger.dataset.game);

      if (event.target.closest('[data-close]')) closeGame();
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

  /* ---------- ortak quiz motoru ---------- */

  function renderQuiz(rounds) {
    gameBody.innerHTML = `
      <div class="game-topline">
        <span class="game-count" id="quiz-count"></span>
        <div class="game-dots" id="quiz-dots" aria-hidden="true"></div>
      </div>
      <div class="quiz-prompt" id="quiz-prompt"></div>
      <div class="quiz-answers" id="quiz-answers"></div>
      <p class="game-feedback" id="quiz-feedback" aria-live="polite"></p>
      <div class="quiz-next-wrap" id="quiz-next-wrap"></div>
    `;

    const countEl = document.getElementById('quiz-count');
    const dotsEl = document.getElementById('quiz-dots');
    const promptEl = document.getElementById('quiz-prompt');
    const answersEl = document.getElementById('quiz-answers');
    const feedbackEl = document.getElementById('quiz-feedback');
    const nextWrap = document.getElementById('quiz-next-wrap');

    let index = 0;
    let score = 0;
    let locked = false;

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
      nextWrap.innerHTML = '';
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

      const buttons = [...answersEl.querySelectorAll('.answer-btn')];
      buttons.forEach((btn) => { btn.disabled = true; });

      if (option.correct) {
        score += 1;
        button.classList.add('is-correct');
        feedbackEl.textContent = pick(['Harika! 🌟', 'Süper! 🎉', 'Doğru! 💛', 'Bravo! 👏']);
      } else {
        button.classList.add('is-wrong');
        const correctIndex = rounds[index].options.findIndex((opt) => opt.correct);
        if (buttons[correctIndex]) buttons[correctIndex].classList.add('is-correct');
        feedbackEl.textContent = 'Olsun! Doğru cevap yeşil işaretli. 💡';
      }

      const isLast = index === rounds.length - 1;
      nextWrap.innerHTML = `<button class="btn btn-primary" type="button" id="quiz-next">${isLast ? 'Sonucu gör 🏁' : 'Devam →'}</button>`;
      const nextButton = document.getElementById('quiz-next');
      nextButton.focus();
      nextButton.addEventListener('click', () => {
        index += 1;
        if (index < rounds.length) showRound();
        else showResult();
      });
    }

    function showResult() {
      const stars = score === rounds.length ? '⭐⭐⭐' : score >= Math.ceil(rounds.length / 2) ? '⭐⭐' : '⭐';

      gameBody.innerHTML = `
        <div class="game-result">
          <span class="result-emoji" aria-hidden="true">${score === rounds.length ? '🏆' : '🌈'}</span>
          <p class="result-stars" aria-hidden="true">${stars}</p>
          <h4>${score} / ${rounds.length} doğru!</h4>
          <p>${score === rounds.length ? 'Sen bir yıldızsın, hepsini bildin!' : 'Çok iyiydin! Bir daha oynayıp yıldızları artıralım mı?'}</p>
          <div class="result-actions">
            <button class="btn btn-primary" type="button" data-replay>Tekrar oyna 🔁</button>
            <button class="btn btn-ghost" type="button" data-close>Kapat</button>
          </div>
        </div>
      `;

      gameBody.querySelector('[data-replay]').addEventListener('click', () => {
        if (activeGameId) GAMES[activeGameId].start();
      });
    }

    showRound();
  }

  /* ---------- Sayı Ormanı ---------- */

  function startNumbers() {
    const animals = ['🐰', '🐻', '🐸', '🦊', '🐥', '🐢', '🐞', '🐟'];
    const counts = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).sort((a, b) => a - b);

    const rounds = counts.map((count) => {
      const animal = pick(animals);
      const wrongs = new Set();

      while (wrongs.size < 2) {
        const candidate = count + randInt(-3, 3);
        if (candidate > 0 && candidate !== count) wrongs.add(candidate);
      }

      return {
        prompt: `<p class="prompt-label">Kaç tane var?</p>
          <div class="count-row" aria-hidden="true">${emojiRow(Array(count).fill(animal))}</div>`,
        options: shuffle([count, ...wrongs]).map((n) => ({ label: String(n), correct: n === count }))
      };
    });

    renderQuiz(rounds);
  }

  /* ---------- Renk Diyarı ---------- */

  const PALETTE = [
    { name: 'Kırmızı', css: '#FF6B6B' },
    { name: 'Mavi', css: '#4D96FF' },
    { name: 'Sarı', css: '#FFD93D' },
    { name: 'Yeşil', css: '#51CF66' },
    { name: 'Turuncu', css: '#FF9F43' },
    { name: 'Mor', css: '#B197FC' }
  ];

  function startColors() {
    const targets = sample(PALETTE, 3);

    const rounds = targets.map((color) => {
      const others = sample(PALETTE.filter((c) => c.name !== color.name), 2);
      const options = shuffle([color, ...others]).map((c) => ({
        label: `<span class="color-dot" style="background:${c.css}" aria-hidden="true"></span>${c.name}`,
        correct: c.name === color.name
      }));

      return {
        prompt: `<p class="prompt-label">Bu hangi renk?</p>
          <span class="color-swatch" style="background:${color.css}" aria-hidden="true"></span>`,
        options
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

    renderQuiz(rounds);
  }

  /* ---------- Harf Balonu ---------- */

  function startLetters() {
    const words = [
      { word: 'Elma', emoji: '🍎' },
      { word: 'Kedi', emoji: '🐱' },
      { word: 'Balık', emoji: '🐟' },
      { word: 'Güneş', emoji: '☀️' },
      { word: 'Araba', emoji: '🚗' },
      { word: 'Muz', emoji: '🍌' },
      { word: 'Tavşan', emoji: '🐰' },
      { word: 'İnek', emoji: '🐮' }
    ];
    const alphabet = 'ABCÇDEFGHIİJKLMNOÖPRSŞTUÜVYZ'.split('');

    const rounds = sample(words, 4).map(({ word, emoji }) => {
      const first = word[0];
      const rest = word.slice(1);
      const wrongs = sample(alphabet.filter((letter) => letter !== first), 2);

      return {
        prompt: `<p class="prompt-label">Kelimeyi tamamla</p>
          <div class="letter-word">
            <span class="letter-emoji" aria-hidden="true">${emoji}</span>
            <span class="letter-mask">_${rest}</span>
          </div>`,
        options: shuffle([first, ...wrongs]).map((letter) => ({ label: letter, correct: letter === first }))
      };
    });

    renderQuiz(rounds);
  }

  /* ---------- Mantık Bahçesi ---------- */

  function startLogic() {
    const pool = ['🌸', '🍀', '⭐', '🐞', '🍄', '🌼', '🐝', '🍓'];
    const shapes = [
      { seq: ['a', 'b', 'a', 'b', 'a'], next: 'b' },
      { seq: ['a', 'a', 'b', 'a', 'a'], next: 'b' },
      { seq: ['a', 'b', 'b', 'a', 'b'], next: 'b' },
      { seq: ['a', 'a', 'b', 'b', 'a'], next: 'a' }
    ];

    const rounds = shapes.map(({ seq, next }) => {
      const [a, b] = sample(pool, 2);
      const map = { a, b };
      const answer = map[next];
      const shown = seq.map((key) => map[key]);
      const decoys = sample(pool.filter((emoji) => emoji !== answer), 2);

      return {
        prompt: `<p class="prompt-label">Sırada ne var?</p>
          <div class="pattern-row" aria-hidden="true">${shown.map((emoji) => `<span>${emoji}</span>`).join('')}<span class="q-mark">?</span></div>`,
        options: shuffle([answer, ...decoys]).map((emoji) => ({ label: emoji, correct: emoji === answer }))
      };
    });

    renderQuiz(rounds);
  }

  /* ---------- Yıldız Kaşifi (hafıza) ---------- */

  function startMemory() {
    const emojis = ['🚀', '🌙', '⭐', '🪐'];
    const deck = shuffle([...emojis, ...emojis]);
    let open = [];
    let matched = 0;
    let moves = 0;
    let busy = false;

    gameBody.innerHTML = `
      <div class="memory-info">
        <span>Eşleri bul!</span>
        <span id="memory-moves">0 hamle</span>
      </div>
      <div class="memory-grid" id="memory-grid"></div>
      <p class="game-feedback" id="memory-feedback" aria-live="polite">Aynı iki resmi bul.</p>
      <div class="quiz-next-wrap" id="memory-actions"></div>
    `;

    const grid = document.getElementById('memory-grid');
    const movesEl = document.getElementById('memory-moves');
    const feedbackEl = document.getElementById('memory-feedback');
    const actionsEl = document.getElementById('memory-actions');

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
        first.classList.add('is-matched');
        second.classList.add('is-matched');
        first.disabled = true;
        second.disabled = true;
        first.setAttribute('aria-label', `Eşleşen kart: ${first.dataset.emoji}`);
        second.setAttribute('aria-label', `Eşleşen kart: ${second.dataset.emoji}`);
        open = [];
        matched += 1;
        feedbackEl.textContent = 'Eşleşti! 🎉';
        if (matched === emojis.length) finishMemory();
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

    function finishMemory() {
      feedbackEl.textContent = '';
      actionsEl.innerHTML = `
        <div class="game-result">
          <span class="result-emoji" aria-hidden="true">🏆</span>
          <h4>Tebrikler, kaşif!</h4>
          <p>${moves} hamlede tüm eşleri buldun.</p>
          <div class="result-actions">
            <button class="btn btn-primary" type="button" data-replay>Tekrar oyna 🔁</button>
            <button class="btn btn-ghost" type="button" data-close>Kapat</button>
          </div>
        </div>
      `;
      actionsEl.querySelector('[data-replay]').addEventListener('click', () => {
        if (activeGameId) GAMES[activeGameId].start();
      });
    }
  }

  /* ---------- Masal Kutusu ---------- */

  function startStory() {
    const heroes = [
      { emoji: '🐢', label: 'Kaplumbağa Tosi', name: 'Kaplumbağa Tosi' },
      { emoji: '🦊', label: 'Tilki Fıstık', name: 'Tilki Fıstık' },
      { emoji: '⭐', label: 'Yıldız Pırıl', name: 'Küçük Yıldız Pırıl' },
      { emoji: '☁️', label: 'Bulut Pamuk', name: 'Bulut Pamuk' }
    ];
    const places = [
      { emoji: '🌳', label: 'Sihirli Orman', name: 'Sihirli Orman' },
      { emoji: '🌈', label: 'Renkli Gökyüzü', name: 'Renkli Gökyüzü' },
      { emoji: '🏰', label: 'Şeker Kale', name: 'Şeker Kale' },
      { emoji: '🌊', label: 'Kristal Göl', name: 'Kristal Göl' }
    ];
    const events = [
      {
        emoji: '🗝️',
        label: 'Hazineyi buldu',
        name: 'Hazineyi buldu',
        text: 'yolda parlayan bir anahtar buldu ve kocaman bir hazine sandığı açtı',
        ending: 'Hazinesinin içinde en değerli şeyin arkadaşları olduğunu anladı.'
      },
      {
        emoji: '🤝',
        label: 'Arkadaş edindi',
        name: 'Arkadaş edindi',
        text: 'kaybolmuş küçük bir kuşla tanıştı ve ona yolunu bulmasında yardım etti',
        ending: 'O gün yeni bir dostluk başladı ve gökyüzü daha da renklendi.'
      },
      {
        emoji: '🕊️',
        label: 'Uçmayı öğrendi',
        name: 'Uçmayı öğrendi',
        text: 'cesaretini toplayıp kanatlarını açtı ve ilk kez uçtu',
        ending: 'Yukarıdan bakınca dünyanın ne kadar güzel olduğunu gördü.'
      },
      {
        emoji: '🎉',
        label: 'Şenlik düzenledi',
        name: 'Şenlik düzenledi',
        text: 'bütün dostlarını toplayıp rengârenk bir şenlik düzenledi',
        ending: 'Kahkahalar gece geç saatlere kadar sürmüş ve herkes mutlu uyumuş.'
      }
    ];

    const state = { hero: heroes[0], place: places[0], event: events[0] };

    function optionsHTML(list, selected, kind) {
      return list
        .map((item) => `<button class="story-option${item.name === selected.name ? ' is-picked' : ''}" type="button" data-kind="${kind}" data-value="${item.name}">${item.emoji} ${item.label}</button>`)
        .join('');
    }

    function render() {
      gameBody.innerHTML = `
        <div class="story-step">
          <h4>1 · Kahramanını seç</h4>
          <div class="story-options" data-kind="hero">${optionsHTML(heroes, state.hero, 'hero')}</div>
        </div>
        <div class="story-step">
          <h4>2 · Nerede geçsin?</h4>
          <div class="story-options" data-kind="place">${optionsHTML(places, state.place, 'place')}</div>
        </div>
        <div class="story-step">
          <h4>3 · Ne olsun?</h4>
          <div class="story-options" data-kind="event">${optionsHTML(events, state.event, 'event')}</div>
        </div>
        <div class="story-actions">
          <button class="btn btn-primary" type="button" id="story-tell">Masalı oku 📖</button>
          <button class="btn btn-ghost" type="button" id="story-reset">Baştan 🔄</button>
        </div>
        <div id="story-output" class="story-output" hidden></div>
      `;

      gameBody.querySelectorAll('.story-options').forEach((group) => {
        group.addEventListener('click', (event) => {
          const button = event.target.closest('.story-option');
          if (!button) return;

          const kind = group.dataset.kind;
          const list = kind === 'hero' ? heroes : kind === 'place' ? places : events;
          const found = list.find((item) => item.name === button.dataset.value);
          if (found) state[kind] = found;

          render();
        });
      });

      document.getElementById('story-tell').addEventListener('click', () => {
        const output = document.getElementById('story-output');
        output.hidden = false;
        output.innerHTML = `
          <h4>${state.hero.emoji} ${state.hero.name} · ${state.place.name}</h4>
          <p>Bir varmış bir yokmuş… ${state.hero.name}, ${state.place.name} diyarında yaşarmış. Bir gün ${state.event.text}. ${state.event.ending} Sonra herkes derin bir uykuya dalmış. Son. 🌙</p>
        `;
        output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });

      document.getElementById('story-reset').addEventListener('click', () => {
        state.hero = heroes[0];
        state.place = places[0];
        state.event = events[0];
        render();
      });
    }

    render();
  }

  /* ---------- oyun kayıtları ---------- */

  const GAMES = {
    numbers: { title: 'Sayı Ormanı', icon: '🌳', start: startNumbers },
    colors: { title: 'Renk Diyarı', icon: '🎨', start: startColors },
    letters: { title: 'Harf Balonu', icon: '🎈', start: startLetters },
    memory: { title: 'Yıldız Kaşifi', icon: '🚀', start: startMemory },
    logic: { title: 'Mantık Bahçesi', icon: '🧩', start: startLogic },
    story: { title: 'Masal Kutusu', icon: '📚', start: startStory }
  };
})();
