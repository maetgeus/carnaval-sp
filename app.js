(function () {
  const { UPDATED_AT, GROUPS, MANUAL_2027, MANUAL_MAP, REHEARSALS, SCHOOLS, NEWS } = window.CARNAVAL_DATA;
  const appEl = document.getElementById('app');
  document.getElementById('last-updated').textContent = UPDATED_AT;

  // ==================== WIKIPEDIA FLAG LOADER ====================
  const WIKI_CACHE_KEY = 'anhembi_wiki_thumbs_v1';
  let wikiCache = {};
  try {
    wikiCache = JSON.parse(sessionStorage.getItem(WIKI_CACHE_KEY) || '{}');
  } catch {
    wikiCache = {};
  }

  function hydrateFlags() {
    document.querySelectorAll('[data-wiki-slug]').forEach((el) => {
      const wiki = el.dataset.wikiSlug;
      if (!wiki) return;
      if (wikiCache[wiki] !== undefined) {
        if (wikiCache[wiki]) applyFlagImg(el, wikiCache[wiki]);
        return;
      }
      fetch(`https://pt.wikipedia.org/api/rest_v1/page/summary/${wiki}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          const url = data?.thumbnail?.source || '';
          wikiCache[wiki] = url;
          try {
            sessionStorage.setItem(WIKI_CACHE_KEY, JSON.stringify(wikiCache));
          } catch {}
          if (url) applyFlagImg(el, url);
        })
        .catch(() => {});
    });
  }

  function applyFlagImg(container, url) {
    const isLg = container.classList.contains('flag-fallback-lg');
    const img = document.createElement('img');
    img.src = url;
    img.alt = container.dataset.schoolName || 'Pavilhão';
    img.className = `flag-img ${isLg ? 'flag-img-lg' : ''}`;
    container.replaceWith(img);
  }

  function flagHTML(s, lg) {
    return `<div class="flag-fallback ${lg ? 'flag-fallback-lg' : ''}" data-wiki-slug="${s.wiki}" data-school-name="${s.nome}" style="background:linear-gradient(135deg,${s.cores[0]} 0%,${s.cores[0]} 48%,${s.cores[1]} 52%,${s.cores[1]} 100%)"><span>${s.sigla}</span></div>`;
  }

  // ==================== MODAL / BOTTOM SHEET ====================
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  document.getElementById('modal-close').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function openModal(titleHTML, bodyHTML) {
    modalTitle.innerHTML = titleHTML;
    modalBody.innerHTML = bodyHTML;
    modalBackdrop.style.display = 'flex';
  }

  function closeModal() {
    modalBackdrop.style.display = 'none';
  }

  // ==================== GLOBAL SEARCH (LUPA NO TOPO) ====================
  document.getElementById('open-search').addEventListener('click', () => {
    openModal(
      '<h3>Buscar escola</h3>',
      `
        <input id="global-search-input" class="input" type="search" placeholder="Nome da escola, enredo ou carnavalesco..." autocomplete="off" />
        <div id="global-search-results" class="list"></div>
      `
    );

    const input = document.getElementById('global-search-input');
    const results = document.getElementById('global-search-results');

    function drawSearch() {
      const q = input.value.trim().toLowerCase();
      const hits = (q
        ? SCHOOLS.filter(
            (s) =>
              s.nome.toLowerCase().includes(q) ||
              s.enredo.toLowerCase().includes(q) ||
              s.carnavalesco.toLowerCase().includes(q)
          )
        : SCHOOLS.filter((s) => s.grupo === 'especial')
      ).slice(0, 10);

      results.innerHTML = hits.length
        ? hits
            .map(
              (s) => `
          <a href="#/escola/${s.slug}" class="list-row">
            <div class="list-row-left">
              ${flagHTML(s)}
              <div style="min-width:0">
                <div class="row-title">${s.nome}</div>
                <div class="row-sub">${s.enredo}</div>
              </div>
            </div>
            <span class="tag">${GROUPS[s.grupo].curto}</span>
          </a>`
            )
            .join('')
        : '<p class="muted" style="padding:16px 0">Nenhuma escola encontrada.</p>';

      hydrateFlags();
    }

    input.addEventListener('input', drawSearch);
    drawSearch();
    setTimeout(() => input.focus(), 50);
  });

  // ==================== FEEDBACK LOCAL (TESTE / QA) ====================
  const FEEDBACK_KEY = 'anhembi_feedback_2027_v1';
  let feedbackList = [];
  try {
    feedbackList = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || '[]');
    if (!Array.isArray(feedbackList)) feedbackList = [];
  } catch {
    feedbackList = [];
  }

  function saveFeedbackList() {
    try {
      localStorage.setItem(FEEDBACK_KEY, JSON.stringify(feedbackList));
    } catch {}
    updateFeedbackBadge();
  }

  function updateFeedbackBadge() {
    const badge = document.getElementById('feedback-badge');
    if (!badge) return;
    if (feedbackList.length > 0) {
      badge.textContent = String(feedbackList.length);
      badge.style.display = 'grid';
    } else {
      badge.style.display = 'none';
    }
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getCurrentPageContext() {
    const hash = location.hash.replace(/^#/, '') || '/';
    const [path] = hash.split('?');
    let pagina = 'Início';

    if (path === '/ensaios') {
      pagina = 'Ensaios Técnicos';
    } else if (path === '/desfiles' || path === '/escolas') {
      const activeNightBtn = document.querySelector('#night-chips .chip.active');
      pagina = activeNightBtn ? `Desfiles 2027 · ${activeNightBtn.textContent.trim()}` : 'Desfiles 2027';
    } else if (path === '/manual') {
      pagina = 'Manual do Julgador 2027';
    } else if (path.startsWith('/escola/')) {
      const parts = path.replace('/escola/', '').split('/');
      const school = SCHOOLS.find((x) => x.slug === parts[0]);
      const schoolName = school ? school.nome : parts[0];
      if (parts[1] === 'quesito' && parts[2]) {
        const q = MANUAL_MAP[parts[2]];
        pagina = `${schoolName} · Quesito: ${q ? q.nome : parts[2]}`;
      } else {
        const activeTab = document.querySelector('#school-tabs .tab-btn.active');
        const tabLabel = activeTab ? activeTab.textContent.trim() : 'Enredo';
        const openDetails = document.querySelector('#quesitos-acc details[open]');
        const qOpen = openDetails?.dataset?.qname;
        pagina = qOpen ? `${schoolName} · Aba: ${tabLabel} (${qOpen})` : `${schoolName} · Aba: ${tabLabel}`;
      }
    }

    return { rota: `#${path}`, pagina };
  }

  function formatFeedbackReport() {
    const lines = [
      `# Feedbacks de Teste — Anhembi 2027 (${feedbackList.length} registros)`,
      '',
    ];
    feedbackList.forEach((item, idx) => {
      lines.push(`${idx + 1}. **[${item.categoria}] ${item.pagina}** (\`${item.rota}\`) — ${item.dataHora}`);
      lines.push(`   ${item.texto}`);
      lines.push('');
    });
    return lines.join('\n');
  }

  function openFeedbackModal() {
    const ctx = getCurrentPageContext();
    const categories = ['Link quebrado', 'Análise rasa', 'Dado errado', 'Visual / Layout', 'Sugestão'];
    let selectedCat = categories[0];

    function renderModalContent(statusMsg) {
      openModal(
        '<h3>Feedback desta página</h3>',
        `
          <div class="feedback-context">
            <span class="muted" style="font-size:11px;text-transform:uppercase;font-weight:700">Página detectada automaticamente</span>
            <strong>${escapeHTML(ctx.pagina)}</strong>
            <span class="mono muted" style="font-size:11px">${escapeHTML(ctx.rota)}</span>
          </div>

          <div class="chips" id="fb-cats">
            ${categories
              .map((c) => `<button type="button" class="chip ${c === selectedCat ? 'active' : ''}" data-fbcat="${escapeHTML(c)}">${escapeHTML(c)}</button>`)
              .join('')}
          </div>

          <textarea id="fb-text" class="feedback-textarea" placeholder="O que encontrou de errado ou o que melhorar nesta página?"></textarea>

          <div class="feedback-actions">
            <button type="button" id="fb-save" class="btn btn-accent" style="flex:1">Salvar neste aparelho</button>
          </div>
          ${statusMsg ? `<p id="fb-status" style="font-size:12px;color:var(--ok)">${escapeHTML(statusMsg)}</p>` : '<p id="fb-status" style="font-size:12px;color:var(--ok);display:none"></p>'}

          <div style="border-top:1px solid var(--line);padding-top:14px;display:flex;flex-direction:column;gap:10px">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <strong style="font-size:13px">Salvos localmente (${feedbackList.length})</strong>
              ${
                feedbackList.length
                  ? `
                <div class="feedback-actions">
                  <button type="button" id="fb-copy" class="btn" style="padding:6px 10px;font-size:12px">Copiar tudo</button>
                  <button type="button" id="fb-export" class="btn" style="padding:6px 10px;font-size:12px">Exportar .json</button>
                  <button type="button" id="fb-clear" class="btn" style="padding:6px 10px;font-size:12px;color:var(--warn)">Limpar</button>
                </div>`
                  : ''
              }
            </div>
            ${
              feedbackList.length
                ? `<div style="display:flex;flex-direction:column;gap:8px">
                    ${feedbackList
                      .map(
                        (it) => `
                      <div class="feedback-item">
                        <div class="feedback-item-head">
                          <div style="min-width:0">
                            <span class="tag tag-accent" style="margin-right:6px">${escapeHTML(it.categoria)}</span>
                            <strong style="font-size:13px">${escapeHTML(it.pagina)}</strong>
                            <div class="mono muted" style="font-size:11px;margin-top:2px">${escapeHTML(it.rota)} · ${escapeHTML(it.dataHora)}</div>
                          </div>
                          <button type="button" class="feedback-del" data-fbdel="${it.id}" aria-label="Remover feedback" title="Remover">×</button>
                        </div>
                        <p style="font-size:13px;color:#e4e6f0;white-space:pre-wrap">${escapeHTML(it.texto)}</p>
                      </div>`
                      )
                      .join('')}
                  </div>`
                : '<p class="muted" style="font-size:13px">Nenhum feedback registrado ainda. Os registros ficam salvos neste aparelho para você exportar depois.</p>'
            }
          </div>
        `
      );

      document.querySelectorAll('#fb-cats button').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedCat = btn.dataset.fbcat;
          document.querySelectorAll('#fb-cats button').forEach((b) => b.classList.toggle('active', b === btn));
        });
      });

      const saveBtn = document.getElementById('fb-save');
      const textEl = document.getElementById('fb-text');
      saveBtn.addEventListener('click', () => {
        const texto = textEl.value.trim();
        if (!texto) {
          textEl.focus();
          return;
        }
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        const dataHora = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
        feedbackList.unshift({
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          dataHora,
          rota: ctx.rota,
          pagina: ctx.pagina,
          categoria: selectedCat,
          texto,
        });
        saveFeedbackList();
        renderModalContent('Feedback salvo localmente!');
      });

      const copyBtn = document.getElementById('fb-copy');
      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          const report = formatFeedbackReport();
          const st = document.getElementById('fb-status');
          try {
            await navigator.clipboard.writeText(report);
            st.textContent = 'Relatório copiado! Agora é só colar na conversa.';
            st.style.display = 'block';
          } catch {
            const ta = document.createElement('textarea');
            ta.value = report;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
            st.textContent = 'Relatório copiado! Agora é só colar na conversa.';
            st.style.display = 'block';
          }
        });
      }

      const exportBtn = document.getElementById('fb-export');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          const payload = {
            exportadoEm: new Date().toISOString(),
            total: feedbackList.length,
            feedbacks: feedbackList,
          };
          const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `feedback-carnaval-sp-2027-${new Date().toISOString().slice(0, 10)}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
        });
      }

      const clearBtn = document.getElementById('fb-clear');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          if (!confirm('Apagar todos os feedbacks salvos neste aparelho?')) return;
          feedbackList = [];
          saveFeedbackList();
          renderModalContent('Lista limpa.');
        });
      }

      document.querySelectorAll('[data-fbdel]').forEach((btn) => {
        btn.addEventListener('click', () => {
          feedbackList = feedbackList.filter((it) => it.id !== btn.dataset.fbdel);
          saveFeedbackList();
          renderModalContent('');
        });
      });

      setTimeout(() => textEl?.focus(), 50);
    }

    renderModalContent('');
  }

  const openFeedbackBtn = document.getElementById('open-feedback');
  if (openFeedbackBtn) {
    openFeedbackBtn.addEventListener('click', openFeedbackModal);
  }
  updateFeedbackBadge();

  // ==================== TRACKING LOCAL ====================
  const STORAGE_KEY = 'anhembi_ia_2027_track';
  let tracking = {};
  try {
    tracking = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    tracking = {};
  }
  function saveTracking() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tracking));
    } catch {}
  }

  function formatDateBR(iso) {
    return iso.split('-').reverse().join('/');
  }

  function statusTag(status) {
    if (status === 'analise') return '<span class="tag tag-ok">Com análise</span>';
    return '';
  }

  function sourceChipMeta(f) {
    const tipo = f.tipo || (f.url && f.url.includes('youtube.com') ? 'youtube' : f.url && (f.url.includes('instagram.com') || f.url.includes('x.com')) ? 'social' : 'analise');
    if (tipo === 'youtube') return { icon: '▶', cls: 'source-chip source-chip--youtube' };
    if (tipo === 'instagram') return { icon: '📷', cls: 'source-chip source-chip--social' };
    if (tipo === 'x' || tipo === 'social') return { icon: '𝕏', cls: 'source-chip source-chip--social' };
    if (tipo === 'sinopse') return { icon: '📄', cls: 'source-chip' };
    if (tipo === 'letra') return { icon: '🎵', cls: 'source-chip' };
    return { icon: '📰', cls: 'source-chip' };
  }

  function renderSourceChips(list, label) {
    if (!list || !list.length) return '';
    return `
      <div class="source-list">
        <span class="muted" style="font-size:12px;font-weight:600;width:100%">${label || 'Fontes diretas'}:</span>
        ${list
          .map((f) => {
            const { icon, cls } = sourceChipMeta(f);
            return `<a href="${f.url}" target="_blank" rel="noreferrer" class="${cls}"><span>${icon}</span><span>${f.nome}</span><span class="muted">↗</span></a>`;
          })
          .join('')}
      </div>`;
  }

  function getQuesitoFicha(s, qId) {
    const f = s.ficha || {};
    if (qId === 'enredo' || qId === 'alegoria' || qId === 'fantasia') {
      const val = f.carnavalesco || s.carnavalesco;
      return val ? { label: 'Carnavalesco(a)', value: val } : null;
    }
    if (qId === 'bateria') {
      if (!f.mestreBateria) return null;
      const extra = f.rainhaBateria ? ` · Rainha: ${f.rainhaBateria}` : '';
      return { label: 'Comando da Bateria', value: `${f.mestreBateria}${extra}` };
    }
    if (qId === 'samba-enredo') {
      return f.interprete ? { label: 'Intérprete Oficial 2027', value: f.interprete } : null;
    }
    if (qId === 'harmonia') {
      return f.harmonia ? { label: 'Direção Geral de Harmonia', value: f.harmonia } : null;
    }
    if (qId === 'mestre-sala-porta-bandeira') {
      return f.casal ? { label: '1º Casal MS & PB', value: f.casal } : null;
    }
    if (qId === 'comissao-de-frente') {
      return f.comissaoFrente ? { label: 'Coreógrafo(a)', value: f.comissaoFrente } : null;
    }
    if (qId === 'evolucao') {
      return f.carnaval ? { label: 'Direção Geral de Carnaval', value: f.carnaval } : null;
    }
    return null;
  }

  if (!Object.hasOwn(HTMLDetailsElement.prototype, 'name')) {
    document.addEventListener(
      'toggle',
      (e) => {
        const d = e.target;
        if (!(d instanceof HTMLDetailsElement) || !d.open || !d.hasAttribute('name')) return;
        const name = CSS.escape(d.getAttribute('name'));
        document.querySelectorAll(`details[name="${name}"]`).forEach((other) => {
          if (other !== d) other.open = false;
        });
      },
      { capture: true }
    );
  }

  // ==================== SIDE DRAWER ====================
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const openDrawerBtn = document.getElementById('open-drawer');
  const closeDrawerBtn = document.getElementById('close-drawer');
  if (openDrawerBtn) {
    openDrawerBtn.addEventListener('click', () => {
      drawerBackdrop.style.display = 'flex';
    });
  }
  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener('click', () => {
      drawerBackdrop.style.display = 'none';
    });
  }
  drawerBackdrop.addEventListener('click', (e) => {
    if (e.target === drawerBackdrop) drawerBackdrop.style.display = 'none';
  });

  function setActiveNav(route) {
    document.querySelectorAll('#desktop-nav a, #drawer-nav a').forEach((a) => {
      a.classList.toggle('active', a.dataset.route === route);
    });
  }

  // ==================== HOME (PROTÓTIPO 2 DEFINITIVO) ====================
  function getNextMilestone() {
    const now = new Date();
    const milestones = [
      { date: '2027-01-30T20:00:00-03:00', label: 'para o desfile do Acesso II', sub: '30/01/2027 no Anhembi' },
      { date: '2027-02-05T23:00:00-03:00', label: 'para o Grupo Especial', sub: '05 e 06/02/2027 no Anhembi' },
      { date: '2027-02-07T21:00:00-03:00', label: 'para o Grupo de Acesso I', sub: '07/02/2027 no Anhembi' },
      { date: '2027-02-09T16:00:00-03:00', label: 'para a Apuração', sub: '09/02/2027 no Anhembi' },
      { date: '2028-02-20T20:00:00-03:00', label: 'para o Carnaval 2028', sub: '20/02/2028, abertura no Anhembi' },
    ];
    for (const m of milestones) {
      const target = new Date(m.date);
      if (target > now) {
        const days = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
        return { days, label: m.label, sub: m.sub };
      }
    }
    return { days: 0, label: 'para o Carnaval 2028', sub: 'Anhembi' };
  }

  function renderHome() {
    setActiveNav('home');
    const milestone = getNextMilestone();

    // Filtra apenas datas de ensaio a partir de hoje (sem mostrar datas passadas)
    const now = new Date();
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const upcomingDates = [...new Set(REHEARSALS.map((r) => r.data))].filter((d) => d >= todayIso);
    const radarDates = upcomingDates.slice(0, 4);

    appEl.innerHTML = `
      <section class="banner-bleed" aria-label="Notícias recentes">
        <div class="banner-track" id="banner-track">
          ${NEWS.map(
            (n, i) => `
            <a href="${n.url}" target="_blank" rel="noreferrer" class="banner-slide" data-slide="${i}">
              <img src="${n.imagem}" alt="${n.titulo}" class="banner-img" ${n.wikiImagem ? `data-banner-wiki="${n.wikiImagem}"` : ''} />
              <div class="banner-scrim"></div>
              <div class="banner-content">
                <div style="display:flex;align-items:center;gap:8px">
                  <span class="tag tag-accent">${n.fonte}</span>
                  <span class="mono" style="font-size:12px;color:#d4d6e0">${n.data}</span>
                </div>
                <h2>${n.titulo}</h2>
                <p>${n.resumo}</p>
              </div>
            </a>`
          ).join('')}
        </div>
        <div class="banner-dots" id="banner-dots">
          ${NEWS.map((_, i) => `<button type="button" class="banner-dot ${i === 0 ? 'active' : ''}" data-dot="${i}" aria-label="Notícia ${i + 1}"></button>`).join('')}
        </div>
      </section>

      <div class="countdown-box" style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div>
          <span class="mono accent" style="font-size:26px;font-weight:700">${milestone.days} ${milestone.days === 1 ? 'dia' : 'dias'}</span>
          <span style="font-size:15px;font-weight:600;margin-left:6px">${milestone.label}</span>
        </div>
        <span class="muted" style="font-size:13px">${milestone.sub}</span>
      </div>

      ${
        radarDates.length
          ? `
        <section class="section">
          <div class="section-head">
            <h2>Radar de Ensaios</h2>
            <a href="#/ensaios" class="link-subtle">Agenda completa</a>
          </div>
          <div class="chips" id="radar-days">
            ${radarDates.map((d, i) => `<button type="button" class="chip ${i === 0 ? 'active' : ''}" data-d="${d}">${formatDateBR(d)}</button>`).join('')}
          </div>
          <div class="list" style="margin-top:12px" id="radar-list"></div>
        </section>`
          : ''
      }

      <section class="section">
        <div class="section-head">
          <h2>Novidades</h2>
        </div>
        <div class="highlight-track">
          <a href="#/escola/mocidade-alegre" class="highlight-card">
            <span class="tag tag-ok" style="width:fit-content">Sinopse divulgada</span>
            <strong style="font-size:15px;margin-top:4px">Mocidade Alegre</strong>
            <p class="muted" style="font-size:13px">Centenário de Ariano Suassuna com Caio Araújo e Leonardo Antan.</p>
          </a>
          <a href="#/escola/estrela-do-terceiro-milenio" class="highlight-card">
            <span class="tag tag-accent" style="width:fit-content">Estreia de peso</span>
            <strong style="font-size:15px;margin-top:4px">Paulo Barros no Grajaú</strong>
            <p class="muted" style="font-size:13px">Expectativa alta em Alegoria e Comissão de Frente na noite de sábado.</p>
          </a>
          <a href="#/escola/rosas-de-ouro" class="highlight-card">
            <span class="tag" style="width:fit-content">Reedição</span>
            <strong style="font-size:15px;margin-top:4px">Mar de Rosas (2005)</strong>
            <p class="muted" style="font-size:13px">Rosas de Ouro aposta em samba consagrado para voltar ao Especial.</p>
          </a>
          <a href="#/escola/dragoes-da-real" class="highlight-card">
            <span class="tag" style="width:fit-content">Especial Sexta</span>
            <strong style="font-size:15px;margin-top:4px">Jorge Freitas na Dragões</strong>
            <p class="muted" style="font-size:13px">4ª escola de sexta com enredo sob as bênçãos de Xangô.</p>
          </a>
        </div>
      </section>
    `;

    // Hidrata imagens do banner se houver wikiImagem
    document.querySelectorAll('[data-banner-wiki]').forEach((img) => {
      const wiki = img.dataset.bannerWiki;
      fetch(`https://pt.wikipedia.org/api/rest_v1/page/summary/${wiki}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.originalimage?.source) img.src = d.originalimage.source;
        })
        .catch(() => {});
    });

    // Controle dos dots do banner
    const track = document.getElementById('banner-track');
    const dots = document.querySelectorAll('#banner-dots .banner-dot');
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.dot);
        track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
      });
    });
    track.addEventListener('scroll', () => {
      const idx = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    });

    // Interatividade do Radar de Ensaios (somente datas futuras)
    if (radarDates.length) {
      const radarList = document.getElementById('radar-list');
      function drawRadar(dateIso) {
        const items = REHEARSALS.filter((r) => r.data === dateIso);
        radarList.innerHTML = items.map((r) => {
          const s = SCHOOLS.find((x) => x.slug === r.slug);
          return `
            <a href="#/escola/${r.slug}" class="list-row">
              <div class="list-row-left">
                <span class="mono accent" style="font-size:13px;width:46px;flex-shrink:0">${r.horario}</span>
                ${s ? flagHTML(s) : ''}
                <span class="row-title">${r.nome}</span>
              </div>
              <span class="tag">${GROUPS[r.grupo].curto}</span>
            </a>`;
        }).join('');
        hydrateFlags();
      }
      document.querySelectorAll('#radar-days button').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#radar-days button').forEach((b) => b.classList.toggle('active', b === btn));
          drawRadar(btn.dataset.d);
        });
      });
      drawRadar(radarDates[0]);
    }

    hydrateFlags();
  }

  // ==================== ENSAIOS ====================
  function renderRehearsals() {
    setActiveNav('ensaios');
    let filterGroup = 'todos';
    const dates = [...new Set(REHEARSALS.map((r) => r.data))];
    let filterDate = 'todas';

    appEl.innerHTML = `
      <h1 class="page-title">Ensaios Técnicos</h1>
      <p class="page-sub">Anhembi, de 19/12/2026 a 24/01/2027. Toque no horário para marcar como assistido.</p>
      <div class="chips" style="margin-top:14px" id="reh-chips">
        <button class="chip active" data-g="todos">Todos</button>
        <button class="chip" data-g="especial">Especial</button>
        <button class="chip" data-g="acesso1">Acesso I</button>
        <button class="chip" data-g="acesso2">Acesso II</button>
      </div>
      <div style="margin-top:12px">
        <select id="reh-date" class="select">
          <option value="todas">Todas as datas (${dates.length})</option>
          ${dates.map((d) => `<option value="${d}">${formatDateBR(d)}</option>`).join('')}
        </select>
      </div>
      <div id="reh-list"></div>
    `;

    function draw() {
      const byDate = {};
      REHEARSALS.forEach((r) => {
        if (filterGroup !== 'todos' && r.grupo !== filterGroup) return;
        if (filterDate !== 'todas' && r.data !== filterDate) return;
        (byDate[r.data] = byDate[r.data] || []).push(r);
      });

      document.getElementById('reh-list').innerHTML = Object.entries(byDate)
        .map(
          ([d, items]) => `
        <section class="section">
          <div class="section-head">
            <h2>${formatDateBR(d)}, ${items[0].dia}</h2>
            <span class="muted" style="font-size:12px">${items.length} escolas</span>
          </div>
          <div class="list">
            ${items
              .map((r) => {
                const watched = !!tracking[r.id]?.watched;
                return `
                <div class="list-row ${watched ? 'watched-row' : ''}">
                  <div class="list-row-left">
                    <button type="button" class="tag ${watched ? 'tag-ok' : 'tag-accent'} mono" data-toggle="${r.id}" style="cursor:pointer">
                      ${r.horario}
                    </button>
                    <a href="#/escola/${r.slug}" class="row-title">${r.nome}</a>
                  </div>
                  <span class="tag">${GROUPS[r.grupo].curto}</span>
                </div>`;
              })
              .join('')}
          </div>
        </section>`
        )
        .join('');

      document.querySelectorAll('[data-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.toggle;
          tracking[id] = { watched: !tracking[id]?.watched };
          saveTracking();
          draw();
        });
      });
    }

    document.querySelectorAll('#reh-chips button').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterGroup = btn.dataset.g;
        document.querySelectorAll('#reh-chips button').forEach((b) => b.classList.toggle('active', b === btn));
        draw();
      });
    });
    document.getElementById('reh-date').addEventListener('change', (e) => {
      filterDate = e.target.value;
      draw();
    });
    draw();
  }

  // ==================== DESFILES ====================
  function renderDesfiles(initialNight) {
    setActiveNav('desfiles');
    const nights = [
      { id: 'a2', label: 'Acesso II (30/01)', list: SCHOOLS.filter((s) => s.grupo === 'acesso2').sort((a, b) => a.ordem - b.ordem) },
      { id: 'esp1', label: 'Especial Sex (05/02)', list: SCHOOLS.filter((s) => s.grupo === 'especial' && s.dataDesfile.startsWith('05/02')).sort((a, b) => a.ordem - b.ordem) },
      { id: 'esp2', label: 'Especial Sáb (06/02)', list: SCHOOLS.filter((s) => s.grupo === 'especial' && s.dataDesfile.startsWith('06/02')).sort((a, b) => a.ordem - b.ordem) },
      { id: 'a1', label: 'Acesso I (07/02)', list: SCHOOLS.filter((s) => s.grupo === 'acesso1').sort((a, b) => a.ordem - b.ordem) },
    ];
    let activeNight = nights.some((n) => n.id === initialNight) ? initialNight : 'esp1';

    appEl.innerHTML = `
      <h1 class="page-title">Desfiles 2027</h1>
      <div class="chips" style="margin-top:14px" id="night-chips">
        ${nights.map((n) => `<button class="chip ${n.id === activeNight ? 'active' : ''}" data-n="${n.id}">${n.label}</button>`).join('')}
      </div>
      <div class="list" style="margin-top:16px" id="night-list"></div>
    `;

    function draw() {
      const current = nights.find((n) => n.id === activeNight);
      document.getElementById('night-list').innerHTML = current.list
        .map(
          (s) => `
        <a href="#/escola/${s.slug}" class="list-row">
          <div class="list-row-left">
            <span class="q-pos mono">${s.ordem}ª</span>
            ${flagHTML(s)}
            <div style="min-width:0">
              <div class="row-title">${s.nome}</div>
              <div class="row-sub">${s.enredo}</div>
            </div>
          </div>
          <span class="muted">›</span>
        </a>`
        )
        .join('');
      hydrateFlags();
    }

    document.querySelectorAll('#night-chips button').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeNight = btn.dataset.n;
        document.querySelectorAll('#night-chips button').forEach((b) => b.classList.toggle('active', b === btn));
        draw();
      });
    });
    draw();
  }

  // ==================== MANUAL ====================
  function renderManual() {
    setActiveNav('manual');
    appEl.innerHTML = `
      <h1 class="page-title">Manual do Julgador 2027</h1>
      <p class="page-sub">Toque em qualquer quesito para ver critérios e penalizações.</p>
      <div class="list" style="margin-top:18px">
        ${MANUAL_2027.map(
          (q) => `
          <button type="button" class="quesito-btn" data-manual="${q.id}">
            <div>
              <div class="row-title">${q.nome}</div>
              <div class="row-sub">Módulo ${q.modulo === 'musica' ? 'Música' : 'Visual'}</div>
            </div>
            <span class="muted">›</span>
          </button>`
        ).join('')}
      </div>
    `;

    document.querySelectorAll('[data-manual]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = MANUAL_MAP[btn.dataset.manual];
        openModal(
          `<h3>${q.nome}</h3>`,
          `
            <p>${q.resumo}</p>
            <div class="detail-block">
              <h4>Critérios oficiais</h4>
              <ul>${q.criterios.map((c) => `<li>${c}</li>`).join('')}</ul>
            </div>
            <div class="detail-block">
              <h4>Penalizações</h4>
              <p><strong>Leve:</strong> ${q.penalizacoes.leve}</p>
              <p style="margin-top:4px"><strong>Média:</strong> ${q.penalizacoes.media}</p>
              <p style="margin-top:4px"><strong>Grave:</strong> ${q.penalizacoes.grave}</p>
            </div>
            <div class="detail-block">
              <h4>Nos ensaios técnicos</h4>
              <p>${q.focoEnsaio}</p>
            </div>
          `
        );
      });
    });
  }

  // ==================== PÁGINA DA ESCOLA (HÍBRIDA DEFINITIVA) ====================
  function renderSchoolDetail(slug) {
    setActiveNav('desfiles');
    const s = SCHOOLS.find((x) => x.slug === slug);
    if (!s) {
      appEl.innerHTML = `<p>Escola não encontrada.</p>`;
      return;
    }

    const sambaData = s.quesitos['samba-enredo'];
    const enredoData = s.quesitos['enredo'];
    const setores = enredoData?.blocos?.[0]?.itens || [];

    appEl.innerHTML = `
      <a href="#/desfiles" class="muted" style="font-size:13px">‹ Desfiles</a>

      <div style="display:flex;align-items:center;gap:16px;margin-top:16px">
        ${flagHTML(s, true)}
        <div style="min-width:0">
          <h1 class="page-title">${s.nome}</h1>
          <p class="muted" style="font-size:13px;margin-top:2px">${GROUPS[s.grupo].nome} · ${s.ordem}ª a desfilar · ${s.dataDesfile}</p>
        </div>
      </div>

      <div class="tab-bar" id="school-tabs">
        <button type="button" class="tab-btn active" data-tab="enredo">Enredo</button>
        <button type="button" class="tab-btn" data-tab="samba">Samba</button>
        <button type="button" class="tab-btn" data-tab="quesitos">Quesitos</button>
      </div>

      <div id="school-tab-panel" style="margin-top:20px"></div>
    `;

    hydrateFlags();

    const panel = document.getElementById('school-tab-panel');
    let sinopseExpanded = false;

    function drawTab(tab) {
      if (tab === 'enredo') {
        const fontesEnredo = renderSourceChips(enredoData?.fontesQuesito, 'Análises e vídeos sobre o enredo');

        const sinopseInline = s.sinopseOficial?.divulgada
          ? `
            <div style="margin-top:12px">
              <button type="button" id="toggle-sinopse" class="link-subtle" style="background:none;border:none;padding:0;cursor:pointer;font-family:inherit">
                ${sinopseExpanded ? 'Recolher sinopse ▴' : 'Ler mais (sinopse oficial) ▾'}
              </button>
              ${
                sinopseExpanded
                  ? `
                <div class="panel" style="margin-top:10px">
                  <ul style="padding-left:18px;font-size:14px;color:#d4d6e0;display:flex;flex-direction:column;gap:8px">
                    ${s.sinopseOficial.topicos.map((t) => `<li>${t}</li>`).join('')}
                  </ul>
                  <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line)">
                    <a href="${s.sinopseOficial.url}" target="_blank" rel="noreferrer" class="source-chip"><span>📄</span><span>Sinopse na fonte (${s.sinopseOficial.fonteNome})</span><span class="muted">↗</span></a>
                  </div>
                </div>`
                  : ''
              }
            </div>`
          : `<p class="muted" style="font-size:13px;margin-top:10px">Sinopse oficial ainda não divulgada.</p>`;

        const linksOficiais = [];
        if (s.ligaUrl) linksOficiais.push({ tipo: 'letra', nome: 'Página Oficial 2027 (Liga-SP)', url: s.ligaUrl });
        if (s.youtubeClipe) linksOficiais.push({ tipo: 'youtube', nome: 'Clipe Oficial 2027 (YouTube)', url: s.youtubeClipe });
        if (s.instagram) linksOficiais.push({ tipo: 'instagram', nome: 'Instagram Oficial', url: s.instagram });

        panel.innerHTML = `
          <div class="timeline-step">
            <div class="muted" style="font-size:11px;text-transform:uppercase;font-weight:700">Enredo 2027 · ${s.carnavalesco}</div>
            <strong class="accent" style="font-size:17px;display:block;margin-top:4px">${s.enredo}</strong>
            <p style="font-size:14px;color:#d4d6e0;margin-top:8px">${s.explicacaoEnredo}</p>
            ${sinopseInline}
            ${fontesEnredo}
          </div>
          ${
            setores.length
              ? setores
                  .map(
                    (st, i) => `
                <div class="timeline-step">
                  <div class="muted" style="font-size:11px;text-transform:uppercase;font-weight:700">Setor ${i + 1}</div>
                  <p style="font-size:14px;color:#e4e6f0;margin-top:4px">${st}</p>
                </div>`
                  )
                  .join('')
              : `
                <div class="timeline-step">
                  <div class="muted" style="font-size:11px;text-transform:uppercase;font-weight:700">Setores na pista</div>
                  <p class="muted" style="font-size:13px;margin-top:4px">Divisão oficial de setores ainda não divulgada.</p>
                </div>`
          }

          ${
            linksOficiais.length
              ? `<section class="section">${renderSourceChips(linksOficiais, 'Canais oficiais 2027')}</section>`
              : ''
          }

          <section class="section">
            <div class="section-head"><h2>Ensaios técnicos</h2></div>
            <div class="list">
              ${
                s.ensaios.length
                  ? s.ensaios
                      .map(
                        (e) => `
                  <div class="list-row">
                    <span class="row-title">${formatDateBR(e.data)}, ${e.dia}</span>
                    <span class="mono accent" style="font-size:13px">${e.horario}</span>
                  </div>`
                      )
                      .join('')
                  : '<p class="muted" style="font-size:13px;padding:12px 0">Agenda em atualização.</p>'
              }
            </div>
          </section>
        `;

        const toggleBtn = document.getElementById('toggle-sinopse');
        if (toggleBtn) {
          toggleBtn.addEventListener('click', () => {
            sinopseExpanded = !sinopseExpanded;
            drawTab('enredo');
          });
        }
      } else if (tab === 'samba') {
        const fontesLetraHTML = renderSourceChips(sambaData?.fontesLetra, 'Onde encontrar a letra e o clipe');
        const interprete = sambaData?.interprete || s.ficha?.interprete || '';
        const creditsRows = [];
        if (sambaData?.compositores) creditsRows.push(`<div><strong>Compositores:</strong> ${sambaData.compositores}</div>`);
        if (interprete) creditsRows.push(`<div><strong>Intérprete:</strong> ${interprete}</div>`);
        if (sambaData?.reeditadoNota) creditsRows.push(`<div><strong>Observação:</strong> ${sambaData.reeditadoNota}</div>`);

        panel.innerHTML = sambaData?.letra
          ? `
            <div class="panel">
              <pre class="samba-letra">${sambaData.letra}</pre>
              ${creditsRows.length ? `<div class="samba-credits">${creditsRows.join('')}</div>` : ''}
              ${fontesLetraHTML}
            </div>`
          : `<div class="panel"><p class="muted">Letra oficial do samba-enredo 2027 ainda não adicionada para esta escola.</p></div>`;
      } else {
        // Aba Quesitos: Acordeão exclusivo no Modo Direto
        panel.innerHTML = `
          <div class="list" id="quesitos-acc">
            ${s.ordemDestaque
              .map((qId, idx) => {
                const qManual = MANUAL_MAP[qId];
                const qData = s.quesitos[qId];
                const fichaInfo = getQuesitoFicha(s, qId);
                const fontesInline =
                  qData.fontesQuesito && qData.fontesQuesito.length
                    ? `<div class="q-src-inline">${qData.fontesQuesito.map((f) => `<a href="${f.url}" target="_blank" rel="noreferrer">${f.tipo === 'youtube' ? '▶ ' : ''}${f.nome} ↗</a>`).join('')}</div>`
                    : '';

                return `
                <details class="accordion-item" name="quesitos-escola" data-qname="${qManual.nome}">
                  <summary class="accordion-trigger">
                    <div class="list-row-left">
                      <span class="q-pos mono ${idx < 3 ? 'q-pos-top' : ''}">${idx + 1}º</span>
                      <span>${qManual.nome}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px">
                      ${statusTag(qData.status)}
                      <span class="accordion-chevron" aria-hidden="true">+</span>
                    </div>
                  </summary>
                  <div class="accordion-body">
                    <div class="q-direct">
                      ${
                        fichaInfo
                          ? `<div style="font-size:12px;color:var(--muted)"><strong style="color:#f4f4f6">${fichaInfo.label}:</strong> ${fichaInfo.value}</div>`
                          : ''
                      }
                      <p style="font-size:14px;line-height:1.65;color:${qData.status === 'analise' ? '#f1f5f9' : 'var(--muted)'};max-width:74ch">${qData.fontesTexto}</p>
                      ${
                        qData.blocos && qData.blocos.length
                          ? qData.blocos
                              .map(
                                (b) => `
                            <div style="margin-top:4px">
                              <div class="muted" style="font-size:11px;text-transform:uppercase;font-weight:700;margin-bottom:6px">${b.titulo}</div>
                              <ul class="q-manual-list">${b.itens.map((it) => `<li>${it}</li>`).join('')}</ul>
                            </div>`
                              )
                              .join('')
                          : ''
                      }
                      ${fontesInline}
                      <details class="q-manual-details">
                        <summary>O que observar na pista? ▾</summary>
                        <div class="q-manual-box">
                          <p class="q-manual-resumo">${qManual.resumo}</p>
                          <ul class="q-manual-list">
                            ${qManual.criterios.map((c) => `<li>${c}</li>`).join('')}
                          </ul>
                          <div class="q-pen-grid">
                            <div><span class="q-pen-leve">Leve:</span> ${qManual.penalizacoes.leve}</div>
                            <div><span class="q-pen-media">Média:</span> ${qManual.penalizacoes.media}</div>
                            <div><span class="q-pen-grave">Grave:</span> ${qManual.penalizacoes.grave}</div>
                          </div>
                        </div>
                      </details>
                    </div>
                  </div>
                </details>`;
              })
              .join('')}
          </div>
        `;
      }
    }

    document.querySelectorAll('#school-tabs button').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#school-tabs button').forEach((b) => b.classList.toggle('active', b === btn));
        drawTab(btn.dataset.tab);
      });
    });

    drawTab('enredo');
  }

  // ==================== PÁGINA DO QUESITO DA ESCOLA ====================
  function renderSchoolQuesito(slug, qId) {
    setActiveNav('desfiles');
    const s = SCHOOLS.find((x) => x.slug === slug);
    const qManual = MANUAL_MAP[qId];
    if (!s || !qManual) {
      appEl.innerHTML = `<p>Quesito não encontrado.</p><a href="#/desfiles" class="link-subtle">Voltar</a>`;
      return;
    }

    const qData = s.quesitos[qId];
    const fichaInfo = getQuesitoFicha(s, qId);
    const fontesInlineHTML = renderSourceChips(qData.fontesQuesito, 'Análises e vídeos');

    appEl.innerHTML = `
      <a href="#/escola/${s.slug}" class="muted" style="font-size:13px">‹ ${s.nome}</a>

      <div style="display:flex;align-items:center;gap:14px;margin-top:16px">
        ${flagHTML(s)}
        <div style="min-width:0">
          <h1 class="page-title">${qManual.nome}</h1>
          <p class="muted" style="font-size:13px">${s.nome}, ${GROUPS[s.grupo].nome} · Módulo ${qManual.modulo === 'musica' ? 'Música' : 'Visual'}</p>
        </div>
      </div>

      <section class="section">
        <div class="panel">
          ${
            fichaInfo
              ? `<div class="ficha-pill" style="margin-bottom:14px"><strong>${fichaInfo.label}</strong>${fichaInfo.value}</div>`
              : ''
          }
          <div class="detail-block">
            <h4>Análise · ${qManual.nome} na ${s.nome}</h4>
            <p style="font-size:15px;color:#e4e6f0">${qData.fontesTexto}</p>
          </div>
          ${
            qData.blocos && qData.blocos.length
              ? qData.blocos
                  .map(
                    (b) => `
                <div class="detail-block" style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line)">
                  <h4>${b.titulo}</h4>
                  <ul style="font-size:14px;color:#d4d6e0;gap:8px">
                    ${b.itens.map((it) => `<li>${it}</li>`).join('')}
                  </ul>
                </div>`
                  )
                  .join('')
              : ''
          }
          ${
            qData.letra
              ? `
            <div class="detail-block" style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line)">
              <h4>Letra oficial do samba-enredo 2027</h4>
              <pre class="samba-letra" style="margin-top:8px">${qData.letra}</pre>
              ${
                qData.compositores
                  ? `<div class="samba-credits"><div><strong>Compositores:</strong> ${qData.compositores}</div></div>`
                  : ''
              }
            </div>`
              : ''
          }
          ${fontesInlineHTML}
        </div>
      </section>

      ${
        qData.fotos && qData.fotos.length
          ? `
        <section class="section">
          <div class="section-head"><h2>Divulgações oficiais</h2></div>
          <div class="grid-2">
            ${qData.fotos.map((f) => `<figure class="panel"><img src="${f.url}" alt="${f.legenda}" style="width:100%;border-radius:10px" /><figcaption class="muted" style="font-size:12px;margin-top:8px">${f.legenda}</figcaption></figure>`).join('')}
          </div>
        </section>`
          : ''
      }

      <section class="section">
        <div class="section-head">
          <h2>O que observar na pista?</h2>
        </div>
        <div class="panel" style="display:flex;flex-direction:column;gap:16px">
          <div class="detail-block">
            <h4>O que é avaliado</h4>
            <p style="font-size:14px;color:#d4d6e0">${qManual.resumo}</p>
          </div>
          <div class="detail-block">
            <h4>Critérios oficiais da Liga-SP</h4>
            <ul style="font-size:14px;color:#d4d6e0">
              ${qManual.criterios.map((c) => `<li>${c}</li>`).join('')}
            </ul>
          </div>
          <div class="detail-block">
            <h4>Penalizações previstas no Manual</h4>
            <p style="font-size:14px;color:#d4d6e0"><strong>Leve:</strong> ${qManual.penalizacoes.leve}</p>
            <p style="font-size:14px;color:#d4d6e0;margin-top:4px"><strong>Média:</strong> ${qManual.penalizacoes.media}</p>
            <p style="font-size:14px;color:#d4d6e0;margin-top:4px"><strong>Grave:</strong> ${qManual.penalizacoes.grave}</p>
          </div>
          <div class="detail-block">
            <h4>Nos ensaios técnicos</h4>
            <p style="font-size:14px;color:#d4d6e0">${qManual.focoEnsaio}</p>
          </div>
        </div>
      </section>
    `;

    hydrateFlags();
  }

  // ==================== ROUTER ====================
  function router() {
    closeModal();
    drawerBackdrop.style.display = 'none';
    const hash = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = hash.split('?');
    const params = new URLSearchParams(qs || '');

    if (path === '/' || path === '') return renderHome();
    if (path === '/ensaios') return renderRehearsals();
    if (path === '/desfiles' || path === '/escolas') return renderDesfiles(params.get('noite'));
    if (path === '/manual') return renderManual();
    if (path.startsWith('/escola/')) {
      const parts = path.replace('/escola/', '').split('/');
      if (parts[1] === 'quesito' && parts[2]) {
        return renderSchoolQuesito(parts[0], parts[2]);
      }
      return renderSchoolDetail(parts[0]);
    }
    renderHome();
  }

  window.addEventListener('hashchange', router);
  router();

  // ==================== PWA (INSTALAÇÃO NO CELULAR + OFFLINE) ====================
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  const installBtn = document.getElementById('install-pwa-btn');
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;

  if (installBtn && isStandalone) {
    installBtn.style.display = 'none';
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtn) installBtn.style.display = 'inline-flex';
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (installBtn) installBtn.style.display = 'none';
  });

  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      drawerBackdrop.style.display = 'none';
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
      } else {
        const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
        openModal(
          '<h3>Instalar no celular</h3>',
          isIOS
            ? '<p>No Safari (iPhone/iPad), toque no ícone de <strong>Compartilhar</strong> na barra inferior e escolha <strong>Adicionar à Tela de Início</strong>.</p>'
            : '<p>No menu do seu navegador (três pontinhos no canto superior), toque em <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>.</p>'
        );
      }
    });
  }
})();
