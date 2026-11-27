/* =========================================================
   CONFIGURAÇÃO — edite aqui
   ========================================================= */
const CONFIG = {
  // Número do WhatsApp com DDI + DDD, só dígitos. Ex.: 5511999998888
  whatsapp: '553430992622', // (34) 3099-2622
  mensagemPadrao: 'Olá! Quero saber mais sobre a Colônia de Férias "6 Semanas, 6 Aventuras".',
  // Fim das inscrições (horário de Brasília)
  prazo: '2026-11-30T23:59:59-03:00',
};

(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- WhatsApp ---------- */
  const whatsLink = (msg) =>
    `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg || CONFIG.mensagemPadrao)}`;
  $$('[data-whats]').forEach((a) => {
    a.href = whatsLink(a.dataset.msg);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ---------- Loader ---------- */
  const loader = $('#loader');
  const LOADER_MS = reduce ? 0 : 2200;
  if (reduce) {
    loader?.remove();
    $$('.hero__line').forEach((l) => (l.style.animation = 'none'));
  } else {
    // Se a página foi aberta direto numa âncora, pula a animação.
    const skip = location.hash && location.hash !== '#topo';
    const done = () => {
      loader.classList.add('is-done');
      setTimeout(() => loader.remove(), 1000);
    };
    if (skip) {
      loader.remove();
      $$('.hero__line').forEach((l) => (l.style.animationDelay = '0s'));
    } else {
      setTimeout(done, LOADER_MS);
    }
  }

  /* ---------- Título do hero ocupa a largura toda ---------- */
  const fitLines = () => {
    const lines = $$('[data-fit]');
    if (!lines.length) return;
    const width = lines[0].parentElement.clientWidth;
    lines.forEach((l) => (l.style.fontSize = ''));
    // Usa o mesmo tamanho para as duas linhas (a mais longa define).
    const longest = Math.max(...lines.map((l) => l.scrollWidth));
    const base = parseFloat(getComputedStyle(lines[0]).fontSize);
    const maxBySpace = window.innerHeight * 0.22;
    const size = Math.min((base * width) / longest, maxBySpace, 272);
    lines.forEach((l) => (l.style.fontSize = `${size}px`));
  };
  document.fonts?.ready.then(fitLines);
  fitLines();

  /* ---------- Menu mobile ---------- */
  const menu = $('#menu');
  const menuBtn = $('#menu-btn');
  const setMenu = (open) => {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('is-locked', open);
    if (open) $('a', menu).focus();
    else menuBtn.focus();
  };
  menuBtn.addEventListener('click', () => setMenu(true));
  $('#menu-close').addEventListener('click', () => setMenu(false));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) setMenu(false);
  });

  /* ---------- Revelação palavra por palavra ---------- */
  $$('[data-reveal-words]').forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words
      .map((w, i) => `<span class="w" aria-hidden="true" style="--i:${i}">${w}</span>`)
      .join(' ');
  });
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.4 }
    );
    $$('[data-reveal-words]').forEach((el) => io.observe(el));
  } else {
    $$('[data-reveal-words]').forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Contagem regressiva ---------- */
  const deadline = new Date(CONFIG.prazo).getTime();
  const pad = (n) => String(n).padStart(2, '0');
  const tick = () => {
    const diff = Math.max(0, deadline - Date.now());
    const d = Math.floor(diff / 864e5);
    const h = Math.floor((diff % 864e5) / 36e5);
    const m = Math.floor((diff % 36e5) / 6e4);
    const s = Math.floor((diff % 6e4) / 1e3);
    const vals = { d, h, m, s };
    $$('[data-cd]').forEach((el) => (el.textContent = pad(vals[el.dataset.cd])));
    if (diff === 0) {
      const note = $('[data-cd-note]');
      if (note) note.textContent = 'Inscrições encerradas. Fale com a gente para entrar na lista de espera.';
      return false;
    }
    return true;
  };
  if (tick()) {
    const timer = setInterval(() => tick() || clearInterval(timer), 1000);
  }

  /* ---------- Rolagem: progresso, aventuras, roda, vídeo ---------- */
  const bar = $('#progress-bar');
  const adv = $('#aventuras');
  const advTrack = $('#adv-track');
  const advProgress = $('#adv-progress');
  const wheel = $('#wheel');
  const expand = $('#edicoes');
  const media = $('#expand-media .media-ph--video');

  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const sectionProgress = (el) => {
    const r = el.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    return total > 0 ? clamp01(-r.top / total) : 0;
  };

  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;

    if (reduce) return;

    const pa = sectionProgress(adv);
    const panels = advTrack.children.length;
    advTrack.style.transform = `translate3d(${-pa * (panels - 1) * 100}vw,0,0)`;
    advProgress.style.transform = `scaleX(${pa})`;

    wheel.style.setProperty('--rot', `${window.scrollY * 0.12}deg`);

    const pe = sectionProgress(expand);
    const eased = pe < 0.85 ? pe / 0.85 : 1;
    expand.style.setProperty('--p', (eased * eased * (3 - 2 * eased)).toFixed(4));
    media?.style.setProperty('--rot', `${window.scrollY * 0.08}deg`);
  };
  const requestTick = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  };
  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', () => {
    fitLines();
    requestTick();
  });
  onScroll();

  /* ---------- Planos → pré-seleciona no formulário ---------- */
  const planSelect = $('#f-plano');
  $$('[data-plan]').forEach((btn) =>
    btn.addEventListener('click', () => {
      planSelect.value = btn.dataset.plan;
    })
  );

  /* ---------- Formulário: várias crianças ---------- */
  const kidsList = $('#kids-list');
  const kidsNote = $('#kids-note');
  const addBtn = $('#kid-add');
  const MAX_KIDS = 6;
  const renumberKids = () => {
    const kids = $$('.kid', kidsList);
    kids.forEach((kid, i) => {
      const n = i + 1;
      const [nome, idade] = $$('input', kid);
      const [lNome, lIdade] = $$('label', kid);
      nome.id = `kid-nome-${n}`;
      lNome.htmlFor = nome.id;
      lNome.textContent = `Nome da criança ${n}`;
      idade.id = `kid-idade-${n}`;
      lIdade.htmlFor = idade.id;
      const del = $('.kid__remove', kid);
      if (del) del.setAttribute('aria-label', `Remover criança ${n}`);
    });
    kidsNote.hidden = kids.length < 2;
    addBtn.hidden = kids.length >= MAX_KIDS;
  };
  addBtn.addEventListener('click', () => {
    const kid = $('.kid', kidsList).cloneNode(true);
    $$('input', kid).forEach((i) => {
      i.value = '';
      i.removeAttribute('aria-invalid');
    });
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'kid__remove';
    del.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-plus"/></svg>';
    del.addEventListener('click', () => {
      kid.remove();
      renumberKids();
      addBtn.focus();
    });
    kid.appendChild(del);
    kidsList.appendChild(kid);
    renumberKids();
    $('input', kid).focus();
  });

  /* ---------- Formulário → WhatsApp ---------- */
  const form = $('#lead-form');
  const err = $('#form-error');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const required = $$('[required]', form);
    let ok = true;
    required.forEach((f) => {
      const bad = !f.value.trim() || (f.type === 'tel' && f.value.replace(/\D/g, '').length < 10);
      f.setAttribute('aria-invalid', String(bad));
      if (bad) ok = false;
    });
    err.hidden = ok;
    if (!ok) {
      required.find((f) => f.getAttribute('aria-invalid') === 'true')?.focus();
      return;
    }
    const kids = $$('.kid', kidsList).map((kid) => {
      const [nome, idade] = $$('input', kid);
      return `• ${nome.value.trim()} (${idade.value} anos)`;
    });
    const msg = [
      'Olá! Quero garantir vaga na Colônia de Férias "6 Semanas, 6 Aventuras".',
      `Responsável: ${$('#f-nome').value.trim()}`,
      `WhatsApp: ${$('#f-tel').value.trim()}`,
      kids.length > 1 ? `Crianças (${kids.length}):` : 'Criança:',
      ...kids,
      `Pacote: ${planSelect.value}`,
      kids.length > 1 ? 'São irmãos: gostaria de saber do desconto especial.' : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(whatsLink(msg), '_blank', 'noopener');
  });

  // Máscara simples de telefone
  $('#f-tel').addEventListener('input', (e) => {
    const d = e.target.value.replace(/\D/g, '').slice(0, 11);
    let out = d;
    if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 7) out = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    e.target.value = out;
  });
})();
