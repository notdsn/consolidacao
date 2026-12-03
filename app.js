import * as C from './core.js';
const { uid, hoje, somarDias, inicioSemana, fimSemana, dataBR, dataCurta, soData, soHora, diaSemana, difDias, paraDate, dataTexto, formatarTelefone, linkWA, telefoneWA, porId, ativas, contexto, progresso, STATUS, AULA_STATUS, VAI_FAZER, MESES } = C;

/* ====================== utilidades ====================== */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const $ = (s, r = document) => r.querySelector(s);
const primeiroNome = n => String(n || '').trim().split(/\s+/)[0] || '';
const iniciais = n => { const p = String(n || '?').trim().split(/\s+/); return ((p[0] || '?')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); };
const ordenar = (l, k = 'nome') => [...l].sort((a, b) => String(a[k]).localeCompare(String(b[k]), 'pt-BR'));
const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;

const IC = {
  home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  cal: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  mais: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
  voltar: '<path d="M15 5l-7 7 7 7"/>',
  busca: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  wa: '<path d="M3 21l1.6-5A8.5 8.5 0 1 1 8 19.5z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-.8-.4-1.6-1.2-2-2l.8-1-1-2z"/>',
  fone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  lixo: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  sino: '<path d="M6 17V11a6 6 0 1 1 12 0v6l2 2H4zM10 21h4"/>',
  alerta: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18.2v.1"/>',
  bolo: '<path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M12 12V8M12 3.5c1 1 1.2 2 0 3-1.2-1-1-2 0-3zM5 16c2 1.5 4 1.5 7 0s5-1.5 7 0"/>',
  compart: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
  baixar: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  subir: '<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
  copiar: '<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  rede: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5V12M12 12H5.5v4.5M12 12h6.5v4.5"/>',
  predio: '<path d="M4 21V9l8-6 8 6v12zM9 21v-6h6v6M12 9v3M10.5 10.5h3"/>',
  livro: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 7h6"/>',
  eng: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6 8-6s7.2 2 8 6"/>',
  lixeira: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11l4 4M14 11l-4 4"/>',
  disco: '<path d="M5 3h11l3 3v15H5zM8 3v6h7V3M8 21v-7h8v7"/>'
};
const icone = (n, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${IC[n] || ''}</svg>`;

/* ====================== armazenamento ====================== */
const DBNOME = 'consolidacao-mup';
let dbp;
const abrirDB = () => dbp || (dbp = new Promise((ok, erro) => {
  if (!('indexedDB' in window)) return erro(new Error('sem indexedDB'));
  const r = indexedDB.open(DBNOME, 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => ok(r.result);
  r.onerror = () => erro(r.error);
}));
async function idbGet(k) { const db = await abrirDB(); return new Promise((ok, er) => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => ok(q.result); q.onerror = () => er(q.error); }); }
async function idbSet(k, v) { const db = await abrirDB(); return new Promise((ok, er) => { const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = ok; t.onerror = () => er(t.error); }); }
const LS = 'consolidacao:estado';
async function carregar() {
  let e = null;
  try { e = await idbGet('estado'); } catch { /* usa localStorage */ }
  if (!e) { try { e = JSON.parse(localStorage.getItem(LS) || 'null'); } catch { e = null; } }
  return e ? C.lerBackup(JSON.stringify({ app: 'consolidacao-mup', dados: e })) : C.estadoVazio();
}
let gravando = Promise.resolve();
function gravar() {
  const copia = JSON.parse(JSON.stringify(estado));
  gravando = gravando.then(async () => {
    try { await idbSet('estado', copia); } catch { /* ignora */ }
    try { localStorage.setItem(LS, JSON.stringify(copia)); } catch { /* ignora */ }
  });
  return gravando;
}

/* ====================== estado e interface ====================== */
let estado = C.estadoVazio();
const ui = { f: { q: '', rede: '', unidade: '', consolidador: '', status: '', vai: '' }, semana: null, ultimaHora: '19:00' };
try { ui.ultimaHora = localStorage.getItem('consolidacao:hora') || '19:00'; } catch { /* */ }

function commit(msg) { gravar(); render(); if (msg) aviso(msg); }
const agora = () => new Date();

let avisoT;
function aviso(msg, acao) {
  const el = $('#aviso');
  el.innerHTML = `<span>${esc(msg)}</span>` + (acao ? `<button type="button" data-a="aviso-acao">${esc(acao.rotulo)}</button>` : '');
  el.hidden = false; avisoAcao = acao && acao.fn;
  clearTimeout(avisoT); avisoT = setTimeout(() => { el.hidden = true; }, acao ? 8000 : 3200);
}
let avisoAcao = null;

function folha(html) {
  const f = $('#folha');
  f.innerHTML = `<div class="painel" role="dialog" aria-modal="true"><div class="alca"></div>${html}</div>`;
  f.hidden = false; document.body.style.overflow = 'hidden'; $('#aviso').hidden = true;
  const p = $('input:not([type=hidden]),select', f); void p;
}
function fechar() { const f = $('#folha'); f.hidden = true; f.innerHTML = ''; document.body.style.overflow = ''; }

function topo({ titulo, sub = '', voltar = '', acoes = '' }) {
  $('#topo').innerHTML = (voltar
    ? `<a class="voltar" href="#${voltar}" aria-label="Voltar">${icone('voltar')}</a>`
    : `<img class="logo" src="icon.svg" alt="M+UP">`) +
    `<div><h1>${esc(titulo)}</h1>${sub ? `<small>${esc(sub)}</small>` : ''}</div>` + (acoes ? `<div class="acoes">${acoes}</div>` : '');
}

function abasHTML(rota) {
  const h = hoje(agora()), plano = C.planoSemana(estado, inicioSemana(h), agora());
  const n = plano.faltam.length + plano.pendentes.length;
  const aba = (r, ic, nome, extra = '') => `<a class="aba ${rota === r ? 'on' : ''}" href="#/${r}">${icone(ic)}<span>${nome}</span>${extra}</a>`;
  $('#abas').innerHTML = aba('inicio', 'home', 'Início') + aba('semana', 'cal', 'Semana', n ? `<i class="pip">${n > 99 ? '99+' : n}</i>` : '') +
    `<a class="fab" href="#/nova" aria-label="Nova ficha">${icone('plus')}</a>` + aba('pessoas', 'users', 'Pessoas') +
    `<a class="aba ${['mais', 'redes', 'unidades', 'consolidadores', 'aniversarios', 'resumo', 'backup', 'config', 'lixeira', 'alertas'].includes(rota) ? 'on' : ''}" href="#/mais">${icone('mais')}<span>Mais</span></a>`;
}

/* ====================== componentes ====================== */
const kpi = (n, r, cls = '') => `<div class="kpi ${cls}"><b>${n}</b><span>${esc(r)}</span></div>`;
const vazio = (ic, t, s = '', btn = '') => `<div class="vazio">${icone(ic)}<b>${esc(t)}</b>${s ? `<div>${esc(s)}</div>` : ''}${btn ? `<div class="linha-btn">${btn}</div>` : ''}</div>`;
function donut(itens) {
  const tot = itens.reduce((s, i) => s + i.v, 0), R = 46, L = 2 * Math.PI * R;
  let off = 0;
  const arcos = tot ? itens.filter(i => i.v).map(i => { const d = (i.v / tot) * L; const s = `<circle cx="60" cy="60" r="${R}" fill="none" stroke="${i.cor}" stroke-width="16" stroke-dasharray="${d} ${L - d}" stroke-dashoffset="${-off}"/>`; off += d; return s; }).join('') : '';
  return `<div class="donut"><svg viewBox="0 0 120 120" role="img" aria-label="Gráfico"><circle cx="60" cy="60" r="${R}" fill="none" stroke="var(--soft)" stroke-width="16"/>${arcos}</svg><div class="legenda">${itens.map(i => `<div><i style="background:${i.cor}"></i>${esc(i.l)}<b>${i.v}</b></div>`).join('')}</div></div>`;
}
function barras(itens, vazioTxt) {
  if (!itens.length) return `<p class="sub">${vazioTxt}</p>`;
  const max = Math.max(1, ...itens.map(i => i.total));
  return `<div class="hbar">${itens.map(i => `<div class="l"><span title="${esc(i.nome)}">${esc(i.nome)}</span><div class="t"><i style="width:${Math.round(i.total / max * 100)}%"></i></div><b>${i.total}</b></div>`).join('')}</div>`;
}
function statusPill(s) { return `<span class="pill ${s === 'concluido' ? 'ok' : s === 'parou' ? 'bad' : 'acc'}">${esc(STATUS[s] || s)}</span>`; }
function selectLista(nome, lista, sel, vazioRot, extra = '') {
  return `<select name="${nome}" ${extra}><option value="">${esc(vazioRot)}</option>${lista.map(x => `<option value="${esc(x.id)}" ${x.id === sel ? 'selected' : ''}>${esc(x.nome)}${x.ativo === false ? ' (inativo)' : ''}</option>`).join('')}</select>`;
}
function opcoesUnidade(sel, vazioRot = 'Não frequenta nenhuma') {
  const g = ordenar(estado.redes).map(r => {
    const us = ordenar(estado.unidades.filter(u => u.redeId === r.id));
    return us.length ? `<optgroup label="${esc(r.nome)}">${us.map(u => `<option value="${esc(u.id)}" ${u.id === sel ? 'selected' : ''}>${esc(u.nome)}${u.ativo === false ? ' (inativa)' : ''}</option>`).join('')}</optgroup>` : '';
  }).join('');
  return `<option value="">${esc(vazioRot)}</option>${g}`;
}
function btnWA(tel, texto, rot = '', cls = 'icb wa') {
  const l = linkWA(tel, texto);
  return l ? `<a class="${cls}" href="${esc(l)}" target="_blank" rel="noopener" aria-label="WhatsApp">${icone('wa')}${rot ? esc(rot) : ''}</a>` : '';
}
function quandoTexto(q) {
  const d = soData(q), h = hoje(agora());
  const hr = soHora(q);
  const dia = d === h ? 'hoje' : d === somarDias(h, 1) ? 'amanhã' : `${diaSemana(d)} (${dataCurta(d)})`;
  return `${dia}${hr ? ' às ' + hr : ''}`;
}

/* ====================== TELAS ====================== */
const telas = {};

telas.inicio = () => {
  topo({ titulo: 'Consolidação', sub: 'Igreja M+UP', acoes: `<a class="ib" href="#/alertas" aria-label="Alertas">${icone('sino')}</a>` });
  const st = C.estatisticas(estado, agora()), al = C.alertas(estado, agora());
  const h = hoje(agora()), ini = inicioSemana(h);
  const plano = C.planoSemana(estado, ini, agora());
  const vazioTudo = !estado.fichas.length;
  let html = '';
  if (vazioTudo && !estado.redes.length) {
    html += `<div class="card"><h2>👋 Vamos começar</h2><p class="sub" style="margin-top:0">Siga estes 3 passos. Leva poucos minutos.</p>
      <div class="menu">
      <a class="item" href="#/redes"><div class="av">1</div><div class="tx"><b>Cadastre as Redes e as Unidades</b><small>Cada Unidade tem um líder</small></div></a>
      <a class="item" href="#/consolidadores"><div class="av">2</div><div class="tx"><b>Cadastre os consolidadores</b><small>Quem acompanha as pessoas</small></div></a>
      <a class="item" href="#/nova"><div class="av">3</div><div class="tx"><b>Faça a primeira ficha</b><small>Igual à ficha de papel</small></div></a></div></div>
      <div class="card"><h2>💾 Seus dados ficam neste aparelho</h2><p class="sub" style="margin:0">Nada é enviado pra internet. Faça o backup de vez em quando em <b>Mais › Backup</b>. Se for trocar de celular ou de endereço do app, é por lá que você leva tudo.</p></div>`;
  }
  const ultimo = estado.config.ultimoBackup;
  if (estado.fichas.length && (!ultimo || difDias(h, soData(ultimo)) >= 14)) {
    html += `<a class="alerta" href="#/backup">${icone('disco')}<span><b>Faça um backup.</b> ${ultimo ? 'O último foi em ' + dataBR(soData(ultimo)) + '.' : 'Você ainda não fez nenhum.'} Toque aqui.</span></a>`;
  }
  const emC = st.status.em_consolidacao;
  html += `<div class="hero-card"><p>Em consolidação agora</p><h2>${plural(emC, 'pessoa', 'pessoas')}</h2>
    <div class="linha"><div><b>${plano.feitas.length}</b><span>aulas feitas<br>na semana</span></div><div><b>${plano.proximas.length}</b><span>aulas ainda<br>por vir</span></div><div><b>${plano.faltam.length}</b><span>sem aula<br>marcada</span></div></div></div>`;
  if (al.length) {
    html += `<div class="card"><h2>${icone('alerta', 'width="20" height="20"')} Precisa de atenção <a class="mais" href="#/alertas">Ver tudo (${al.length})</a></h2>` +
      al.slice(0, 4).map(a => `<a class="alerta ${a.tipo === 'sem_aula' || a.tipo === 'atrasada' ? 'bad' : ''}" href="#/pessoa/${a.fichaId}">${icone('alerta')}<span>${esc(a.texto)}</span></a>`).join('') + `</div>`;
  }
  html += `<div class="sec">Aceitaram Jesus</div><div class="grade g3">${kpi(st.geral.total, 'No total', 'hero')}${kpi(st.geral.mes, 'Neste mês')}${kpi(st.geral.semana, 'Nesta semana')}</div>`;
  html += `<div class="card" style="margin-top:14px"><h2>Onde aceitaram</h2>${donut([{ l: 'Na Igreja', v: st.igreja.total, cor: '#f0472b' }, { l: 'Na Unidade', v: st.unidade.total, cor: '#ff8a3d' }, { l: 'Não informado', v: st.semInfo, cor: '#c9c5bd' }])}
    <p class="mini" style="margin:12px 0 0">Neste mês: Igreja ${st.igreja.mes} · Unidade ${st.unidade.mes}. Nesta semana: Igreja ${st.igreja.semana} · Unidade ${st.unidade.semana}.</p></div>`;
  html += `<div class="grade g3">${VAI_FAZER.map(v => kpi(st.vaiFazer[v], v)).join('')}</div>
    <div class="grade g3" style="margin-top:10px">${kpi(st.status.em_consolidacao, 'Em consolidação')}${kpi(st.status.concluido, 'Concluídos')}${kpi(st.status.parou, 'Pararam')}</div>`;
  html += `<div class="card" style="margin-top:14px"><h2>Novas fichas por semana</h2><div class="colunas">${(() => { const m = Math.max(1, ...st.semanas.map(s => s.n)); return st.semanas.map(s => `<div class="c ${s.n ? '' : 'zero'}"><b>${s.n}</b><i style="height:${Math.max(3, Math.round(s.n / m * 70))}px"></i>${s.rotulo}</div>`).join(''); })()}</div></div>`;
  html += `<div class="card"><h2>Por Rede</h2>${barras(ordenar(st.porRede.filter(r => r.ativo), 'nome').sort((a, b) => b.total - a.total), 'Cadastre as Redes em Mais › Redes.')}</div>`;
  html += `<div class="card"><h2>Por Unidade</h2>${barras(st.porUnidade.filter(u => u.total || u.ativo).sort((a, b) => b.total - a.total || a.nome.localeCompare(b.nome)).slice(0, 12), 'Cadastre as Unidades em Mais › Unidades.')}${st.porUnidade.length > 12 ? '<p class="mini">Mostrando as 12 com mais pessoas.</p>' : ''}${st.semUnidade ? `<p class="mini">${plural(st.semUnidade, 'pessoa não frequenta', 'pessoas não frequentam')} Unidade.</p>` : ''}</div>`;
  html += `<div class="card"><h2>Por consolidador</h2>${barras(st.porConsolidador.filter(c => c.total || c.ativo).sort((a, b) => b.total - a.total), 'Cadastre os consolidadores em Mais › Consolidadores.')}${st.semConsolidador ? `<p class="mini">${plural(st.semConsolidador, 'pessoa sem consolidador', 'pessoas sem consolidador')}.</p>` : ''}</div>`;
  const an = C.aniversarios(estado, h, 14).slice(0, 3);
  if (an.length) html += `<div class="card"><h2>${icone('bolo', 'width="20" height="20"')} Aniversários <a class="mais" href="#/aniversarios">Ver todos</a></h2><div class="lista">${an.map(itemAniv).join('')}</div></div>`;
  $('#view').innerHTML = html;
};

function itemAniv(a) {
  const f = a.ficha;
  const msg = `Parabéns, ${primeiroNome(f.nome)}! 🎉🎂 Deus te abençoe muito! Um abraço da Igreja M+UP.`;
  return `<div class="item"><a class="av" href="#/pessoa/${f.id}" style="text-decoration:none">${a.faltam === 0 ? '🎂' : esc(iniciais(f.nome))}</a><a class="tx" href="#/pessoa/${f.id}" style="text-decoration:none;color:inherit"><b>${esc(f.nome)}</b><small>${a.faltam === 0 ? '<b style="color:var(--accent)">Hoje!</b> ' : a.faltam === 1 ? 'Amanhã · ' : `Em ${a.faltam} dias · `}${dataCurta(a.data)} · ${a.idade} anos</small></a><div class="fim">${btnWA(f.telefone, msg)}</div></div>`;
}

telas.alertas = () => {
  topo({ titulo: 'Alertas', sub: 'O que precisa de atenção', voltar: '/inicio' });
  const al = C.alertas(estado, agora());
  const g = { atrasada: ['Aulas sem confirmação', 'bad'], sem_aula: ['Sem aula há 2 semanas ou mais', 'bad'], parado: ['Parados na mesma lição há 3 semanas ou mais', ''], sem_consolidador: ['Sem consolidador', ''] };
  let html = '';
  for (const [t, [nome, cls]] of Object.entries(g)) {
    const l = al.filter(a => a.tipo === t);
    if (l.length) html += `<div class="sec">${nome} (${l.length})</div>` + l.map(a => `<a class="alerta ${cls}" href="#/pessoa/${a.fichaId}">${icone('alerta')}<span>${esc(a.texto)}</span></a>`).join('');
  }
  $('#view').innerHTML = html || vazio('ok', 'Tudo em dia 🙌', 'Nenhum alerta por enquanto.');
};

/* ---------- Esta semana ---------- */
telas.semana = () => {
  const h = hoje(agora());
  const ini = ui.semana || inicioSemana(h);
  const plano = C.planoSemana(estado, ini, agora());
  topo({ titulo: 'Esta semana', sub: 'Aulas de consolidação', acoes: `<button class="ib" data-a="aula-nova" aria-label="Agendar aula">${icone('plus')}</button>` });
  const atual = ini === inicioSemana(h);
  let html = `<div class="semanav"><button class="icb" data-a="semana-prev" aria-label="Semana anterior">${icone('voltar')}</button><div class="meio">${atual ? 'Esta semana' : ini > inicioSemana(h) ? 'Semana que vem' : 'Semana'}<small>${C.rotuloSemana(ini)}</small></div><button class="icb" data-a="semana-next" aria-label="Próxima semana" style="transform:scaleX(-1)">${icone('voltar')}</button></div>`;
  html += `<div class="grade g3" style="margin-bottom:14px">${kpi(plano.feitas.length, 'Feitas')}${kpi(plano.proximas.length, 'Por vir')}${kpi(plano.pendentes.length + plano.faltaram.length, 'Pendentes')}</div>`;
  if (!atual) html += `<button class="btn peq" data-a="semana-hoje" style="margin-bottom:12px">Voltar para hoje</button>`;
  if (plano.pendentes.length) {
    html += `<div class="sec">Falta confirmar (${plano.pendentes.length})</div>` + plano.pendentes.map(x => cartaoAula(x, true)).join('');
  }
  if (plano.faltam.length) {
    html += `<div class="sec">Sem aula marcada (${plano.faltam.length})</div>` + plano.faltam.map(f => {
      const c = contexto(estado, f), p = progresso(f, estado.config);
      return `<div class="item"><a class="av" href="#/pessoa/${f.id}" style="text-decoration:none">${esc(iniciais(f.nome))}</a><a class="tx" href="#/pessoa/${f.id}" style="text-decoration:none;color:inherit"><b>${esc(f.nome)}</b><small>Próxima: lição ${p.proxima}${c.consolidador ? ' · ' + esc(c.consolidador.nome) : ' · sem consolidador'}</small></a><div class="fim">${btnWA(f.telefone, `Oi, ${primeiroNome(f.nome)}! Tudo bem? Vamos marcar a nossa aula de consolidação desta semana? 🙏`)}<button class="icb" data-a="aula-nova" data-id="${f.id}" aria-label="Agendar">${icone('cal')}</button></div></div>`;
    }).join('');
  }
  const dias = {};
  for (const x of plano.aulas.filter(x => !(plano.pendentes.includes(x)))) (dias[soData(x.aula.quando)] ||= []).push(x);
  const chaves = Object.keys(dias).sort();
  if (chaves.length) html += `<div class="sec">Aulas da semana</div>`;
  for (const d of chaves) html += `<div class="dia ${d === h ? 'hoje' : ''}">${diaSemana(d)} · ${dataCurta(d)}${d === h ? ' · hoje' : ''}</div>` + dias[d].map(x => cartaoAula(x)).join('');
  if (!plano.aulas.length && !plano.faltam.length) html += vazio('cal', 'Nenhuma aula nesta semana', 'Toque no + para agendar uma aula.', `<button class="btn pri" data-a="aula-nova">Agendar aula</button>`);
  $('#view').innerHTML = html;
};

function cartaoAula({ aula, ficha }, mostrarData = false) {
  const c = contexto(estado, ficha);
  const cons = porId(estado.consolidadores, aula.consolidadorId) || c.consolidador;
  const rem = `Oi, ${primeiroNome(ficha.nome)}! Passando pra lembrar da nossa aula de consolidação ${quandoTexto(aula.quando)}. Te espero! 🙏`;
  const remC = `Oi${cons ? ', ' + primeiroNome(cons.nome) : ''}! Lembrete: aula de consolidação com ${ficha.nome} ${quandoTexto(aula.quando)}${aula.licao ? ' (lição ' + aula.licao + ')' : ''}.`;
  return `<div class="aula ${aula.status}"><div class="topo2"><div class="hora">${mostrarData ? dataCurta(soData(aula.quando)) + '<br>' : ''}${soHora(aula.quando) || '--:--'}</div>
    <a class="tx" href="#/pessoa/${ficha.id}" style="flex:1;min-width:0;text-decoration:none;color:inherit"><b style="display:block">${esc(ficha.nome)}</b><small class="sub">${aula.licao ? 'Lição ' + aula.licao + ' · ' : ''}${cons ? esc(cons.nome) : 'sem consolidador'}</small></a>
    <span class="pill ${aula.status === 'feita' ? 'ok' : aula.status === 'faltou' ? 'bad' : mostrarData ? 'warn' : ''}">${esc(mostrarData && aula.status === 'agendada' ? 'Confirmar' : AULA_STATUS[aula.status])}</span></div>
    <div class="acoes">${aula.status === 'agendada' ? `<button class="btn peq pri" data-a="aula-feita" data-f="${ficha.id}" data-id="${aula.id}">${icone('ok')}Feita</button><button class="btn peq" data-a="aula-faltou" data-f="${ficha.id}" data-id="${aula.id}">${icone('x')}Faltou</button>` : `<button class="btn peq" data-a="aula-reabrir" data-f="${ficha.id}" data-id="${aula.id}">Desfazer</button>`}
    <button class="btn peq" data-a="aula-editar" data-f="${ficha.id}" data-id="${aula.id}">${icone('edit')}Editar</button>
    ${aula.status === 'agendada' ? btnWA(ficha.telefone, rem, 'Pessoa', 'btn peq wa') + btnWA(cons && cons.telefone, remC, 'Consolidador', 'btn peq wa') : ''}</div></div>`;
}

/* ---------- Pessoas ---------- */
function filtrarFichas() {
  const f = ui.f, q = norm(f.q);
  return estado.fichas.filter(ativas).filter(x => {
    const u = porId(estado.unidades, x.unidadeId);
    if (q && !norm([x.nome, x.telefone, x.bairro, x.endereco].join(' ')).includes(q)) return false;
    if (f.rede && (!u || u.redeId !== f.rede)) return false;
    if (f.unidade && x.unidadeId !== f.unidade) return false;
    if (f.consolidador === 'none' ? x.consolidadorId : f.consolidador && x.consolidadorId !== f.consolidador) return false;
    if (f.status && x.status !== f.status) return false;
    if (f.vai && !(x.vaiFazer || []).includes(f.vai)) return false;
    return true;
  }).sort((a, b) => (b.data || '').localeCompare(a.data || '') || a.nome.localeCompare(b.nome, 'pt-BR'));
}
function listaPessoasHTML() {
  const l = filtrarFichas();
  const al = new Set(C.alertas(estado, agora()).filter(a => a.tipo === 'sem_aula' || a.tipo === 'parado').map(a => a.fichaId));
  if (!l.length) return estado.fichas.filter(ativas).length ? vazio('busca', 'Ninguém encontrado', 'Tente limpar os filtros.') : vazio('users', 'Nenhuma ficha ainda', 'Cadastre a primeira pessoa que aceitou Jesus.', `<a class="btn pri" href="#/nova">Nova ficha</a>`);
  return `<div class="mini" style="margin:0 2px 8px">${plural(l.length, 'pessoa', 'pessoas')}</div><div class="lista">` + l.map(f => {
    const c = contexto(estado, f), p = progresso(f, estado.config);
    return `<div class="item"><a class="av" href="#/pessoa/${f.id}" style="text-decoration:none">${esc(iniciais(f.nome))}</a>
      <a class="tx" href="#/pessoa/${f.id}" style="text-decoration:none;color:inherit"><b>${esc(f.nome)}</b><small>${esc([c.unidade && c.unidade.nome, c.rede && c.rede.nome].filter(Boolean).join(' · ') || 'Sem Unidade')}</small>
      <div style="display:flex;gap:6px;align-items:center;margin-top:6px">${statusPill(f.status)}<span class="mini">Lição ${p.qtd}/${p.total}</span>${al.has(f.id) ? `<span class="pill warn">${icone('alerta', 'width="12" height="12"')}Atenção</span>` : ''}</div></a>
      <div class="fim">${btnWA(f.telefone, `Oi, ${primeiroNome(f.nome)}! Tudo bem? Aqui é da Igreja M+UP. 🙏`)}</div></div>`;
  }).join('') + '</div>';
}
telas.pessoas = () => {
  topo({ titulo: 'Pessoas', sub: 'Fichas de consolidação' });
  const f = ui.f;
  const sel = (n, rot, lista, v, extra = '') => `<select data-filtro="${n}" aria-label="${rot}"><option value="">${rot}</option>${extra}${lista.map(x => `<option value="${esc(x.id || x.v)}" ${(x.id || x.v) === v ? 'selected' : ''}>${esc(x.nome || x.l)}</option>`).join('')}</select>`;
  $('#view').innerHTML = `<div class="busca">${icone('busca')}<input type="search" data-filtro="q" placeholder="Buscar por nome, telefone ou bairro" value="${esc(f.q)}" aria-label="Buscar"></div>
    <div class="filtros">${sel('rede', 'Rede', ordenar(estado.redes), f.rede)}${sel('unidade', 'Unidade', ordenar(estado.unidades), f.unidade)}${sel('consolidador', 'Consolidador', ordenar(estado.consolidadores), f.consolidador, `<option value="none" ${f.consolidador === 'none' ? 'selected' : ''}>Sem consolidador</option>`)}${sel('status', 'Situação', Object.entries(STATUS).map(([v, l]) => ({ v, l })), f.status)}${sel('vai', 'Vai fazer', VAI_FAZER.map(v => ({ v, l: v })), f.vai)}</div>
    ${Object.values(f).some(Boolean) ? `<button class="btn peq" data-a="limpar-filtros" style="margin-bottom:10px">Limpar filtros</button>` : ''}
    <div id="lista">${listaPessoasHTML()}</div>`;
};

/* ---------- Detalhe da pessoa ---------- */
telas.pessoa = id => {
  const f = porId(estado.fichas, id);
  if (!f || f.excluidaEm) { topo({ titulo: 'Pessoa', voltar: '/pessoas' }); $('#view').innerHTML = vazio('busca', 'Ficha não encontrada'); return; }
  const c = contexto(estado, f), p = progresso(f, estado.config);
  const ida = C.idade(f.nascimento);
  topo({ titulo: f.nome, sub: [ida != null ? ida + ' anos' : '', c.unidade && c.unidade.nome].filter(Boolean).join(' · ') || 'Ficha de consolidação', voltar: '/pessoas', acoes: `<a class="ib" href="#/editar/${f.id}" aria-label="Editar">${icone('edit')}</a>` });
  const aulas = [...(f.aulas || [])].sort((a, b) => b.quando.localeCompare(a.quando));
  const al = C.alertas(estado, agora()).filter(a => a.fichaId === f.id && a.tipo !== 'atrasada');
  const cons = c.consolidador;
  let html = al.map(a => `<div class="alerta ${a.tipo === 'sem_aula' ? 'bad' : ''}">${icone('alerta')}<span>${esc(a.texto.replace(f.nome + ': ', ''))}</span></div>`).join('');
  html += `<div class="card"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${statusPill(f.status)}${(f.vaiFazer || []).map(v => `<span class="pill info">${esc(v)}</span>`).join('')}${f.aceitouEm ? `<span class="pill">Aceitou na ${esc(f.aceitouEm)}</span>` : ''}</div>
    <div class="linha-btn">${f.telefone ? btnWA(f.telefone, `Oi, ${primeiroNome(f.nome)}! Tudo bem? Aqui é da Igreja M+UP. 🙏`, 'WhatsApp', 'btn wa') : ''}${telefoneWA(f.telefone) ? `<a class="btn" href="tel:+${telefoneWA(f.telefone)}">${icone('fone')}Ligar</a>` : ''}${cons && cons.telefone ? btnWA(cons.telefone, `Oi, ${primeiroNome(cons.nome)}! Sobre ${f.nome}: `, 'Consolidador', 'btn wa') : ''}</div></div>`;
  html += `<div class="card"><h2>${icone('livro', 'width="20" height="20"')} Aulas de consolidação · ${p.qtd}/${p.total}</h2><div class="barra" style="margin-bottom:14px"><i style="width:${Math.min(100, Math.round(p.qtd / (estado.config.licoes || 6) * 100))}%"></i></div>
    <div class="licoes">${Array.from({ length: p.total }, (_, i) => i + 1).map(n => `<button class="licao ${p.feitas.has(n) ? 'feita' : n === p.proxima ? 'prox' : ''}" data-a="licao" data-f="${f.id}" data-n="${n}" aria-label="Lição ${n}${p.feitas.has(n) ? ' feita' : ''}">${n}</button>`).join('')}<button class="licao mais" data-a="licao" data-f="${f.id}" data-n="${p.total + 1}" aria-label="Adicionar lição ${p.total + 1}">+</button></div>
    <p class="mini" style="margin:12px 0 0">${p.ultimaLicao ? 'Última lição em ' + dataBR(p.ultimaLicao) + '.' : 'Nenhuma lição feita ainda.'} Toque no número para marcar.</p>
    ${p.completo && f.status === 'em_consolidacao' ? `<div class="linha-btn"><button class="btn pri" data-a="status" data-f="${f.id}" data-s="concluido">🎓 Marcar como concluído</button></div>` : ''}</div>`;
  html += `<div class="card"><h2>Situação</h2><div class="chips">${Object.entries(STATUS).map(([k, v]) => `<button type="button" class="btn peq ${f.status === k ? 'pri' : ''}" data-a="status" data-f="${f.id}" data-s="${k}">${v}</button>`).join('')}</div>${f.dataConclusao ? `<p class="mini" style="margin:10px 0 0">Concluído em ${dataBR(f.dataConclusao)}.</p>` : ''}</div>`;
  html += `<div class="card"><h2>${icone('cal', 'width="20" height="20"')} Aulas agendadas <button class="btn peq pri" style="margin-left:auto" data-a="aula-nova" data-id="${f.id}">${icone('plus')}Agendar</button></h2>${aulas.length ? aulas.map(a => `<div class="aula ${a.status}" style="box-shadow:none"><div class="topo2"><div class="hora">${dataCurta(soData(a.quando))}<br>${soHora(a.quando)}</div><div style="flex:1"><b>${esc(diaSemana(soData(a.quando)))}</b><div class="sub">${a.licao ? 'Lição ' + a.licao + ' · ' : ''}${esc((porId(estado.consolidadores, a.consolidadorId) || {}).nome || 'sem consolidador')}</div></div><span class="pill ${a.status === 'feita' ? 'ok' : a.status === 'faltou' ? 'bad' : ''}">${AULA_STATUS[a.status]}</span></div>
    <div class="acoes">${a.status === 'agendada' ? `<button class="btn peq pri" data-a="aula-feita" data-f="${f.id}" data-id="${a.id}">${icone('ok')}Feita</button><button class="btn peq" data-a="aula-faltou" data-f="${f.id}" data-id="${a.id}">Faltou</button>` : `<button class="btn peq" data-a="aula-reabrir" data-f="${f.id}" data-id="${a.id}">Desfazer</button>`}<button class="btn peq" data-a="aula-editar" data-f="${f.id}" data-id="${a.id}">${icone('edit')}Editar</button></div></div>`).join('') : '<p class="sub" style="margin:0">Nenhuma aula agendada.</p>'}</div>`;
  const kv = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : '';
  html += `<div class="card"><h2>Ficha</h2><dl class="kv">${kv('Data da ficha', dataBR(f.data))}${kv('Nascimento', f.nascimento ? dataBR(f.nascimento) + (ida != null ? ` (${ida} anos)` : '') : '')}${kv('Telefone', esc(formatarTelefone(f.telefone)))}${kv('Endereço', esc(f.endereco))}${kv('Bairro', esc(f.bairro))}${kv('Unidade', c.unidade ? esc(c.unidade.nome) : 'Não frequenta')}${kv('Rede', c.rede ? esc(c.rede.nome) : '')}${kv('Líder', esc(c.lider))}${kv('Consolidador', cons ? esc(cons.nome) : '')}${kv('Área para oração', esc(f.area))}${kv('Melhor horário para visita', esc(f.horario))}${kv('Observações', esc(f.obs))}</dl>
    <div class="linha-btn"><a class="btn" href="#/editar/${f.id}">${icone('edit')}Editar ficha</a><button class="btn perigo" data-a="ficha-excluir" data-f="${f.id}">${icone('lixo')}Excluir</button></div></div>`;
  $('#view').innerHTML = html;
};

/* ---------- Formulário da ficha ---------- */
function telaForm(f) {
  const novo = !f;
  f = f || { data: hoje(agora()), vaiFazer: ['Consolidação'], status: 'em_consolidacao' };
  topo({ titulo: novo ? 'Nova ficha' : 'Editar ficha', sub: 'Ficha de Consolidação', voltar: novo ? '/pessoas' : '/pessoa/' + f.id });
  const u = porId(estado.unidades, f.unidadeId), r = u && porId(estado.redes, u.redeId);
  const semUn = !estado.unidades.length;
  $('#view').innerHTML = `<form data-form="ficha" data-id="${esc(f.id || '')}" autocomplete="off" novalidate>
    <div class="card">
    <div class="campo"><label for="f-data">Data da ficha</label><input id="f-data" type="date" name="data" value="${esc(f.data)}" required></div>
    <div class="campo"><label for="f-nome">Nome</label><input id="f-nome" type="text" name="nome" value="${esc(f.nome)}" placeholder="Nome completo" required autocapitalize="words" enterkeyhint="next"></div>
    <div class="campo"><label for="f-nasc">Data de nascimento</label><input id="f-nasc" type="date" name="nascimento" value="${esc(f.nascimento)}"></div>
    <div class="campo"><label for="f-tel">Telefone</label><input id="f-tel" type="tel" name="telefone" value="${esc(f.telefone)}" placeholder="(21) 90000-0000" inputmode="tel"></div>
    <div class="campo"><label for="f-end">Endereço</label><input id="f-end" type="text" name="endereco" value="${esc(f.endereco)}" placeholder="Rua, número"></div>
    <div class="campo"><label for="f-bairro">Bairro</label><input id="f-bairro" type="text" name="bairro" value="${esc(f.bairro)}"></div></div>
    <div class="card">
    <div class="campo"><div class="rot">Aceitou Jesus em</div><div class="chips">${['Igreja', 'Unidade'].map(v => `<label class="chip"><input type="radio" name="aceitouEm" value="${v}" ${f.aceitouEm === v ? 'checked' : ''}><span>${v}</span></label>`).join('')}</div></div>
    <div class="campo"><div class="rot">Vai fazer</div><div class="chips">${VAI_FAZER.map(v => `<label class="chip"><input type="checkbox" name="vaiFazer" value="${v}" ${(f.vaiFazer || []).includes(v) ? 'checked' : ''}><span>${v}</span></label>`).join('')}</div></div></div>
    <div class="card">
    <div class="campo"><label for="f-unidade">Frequenta Unidade</label><select id="f-unidade" name="unidadeId">${opcoesUnidade(f.unidadeId)}</select>
      <div class="dica" id="f-rede">${semUn ? 'Você ainda não cadastrou Unidades. <a href="#/unidades" style="color:var(--accent)">Cadastrar agora</a>' : r ? 'Rede: <b>' + esc(r.nome) + '</b>' : 'A Rede e o líder são preenchidos sozinhos.'}</div></div>
    <div class="campo"><label for="f-lider">Líder da Unidade</label><input id="f-lider" type="text" name="lider" value="${esc(f.lider || (u && u.lider) || '')}" data-auto="${esc(u && u.lider || '')}" placeholder="Preenche sozinho ao escolher a Unidade"></div>
    <div class="campo"><label for="f-area">Área para oração</label><input id="f-area" type="text" name="area" value="${esc(f.area)}" placeholder="Saúde, família, trabalho..."></div>
    <div class="campo"><label for="f-horario">Melhor horário para visita</label><input id="f-horario" type="text" name="horario" value="${esc(f.horario)}" placeholder="Ex.: sábado de manhã"></div>
    <div class="campo"><label for="f-cons">Consolidador</label><select id="f-cons" name="consolidadorId"><option value="">Escolher depois</option>${ordenar(estado.consolidadores).map(x => `<option value="${esc(x.id)}" ${x.id === f.consolidadorId ? 'selected' : ''}>${esc(x.nome)}${x.ativo === false ? ' (inativo)' : ''}</option>`).join('')}<option value="__novo__">＋ Novo consolidador…</option></select></div>
    ${novo ? '' : `<div class="campo"><label for="f-status">Situação</label><select id="f-status" name="status">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${f.status === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>`}
    <div class="campo"><label for="f-obs">Observações</label><textarea id="f-obs" name="obs" placeholder="Opcional">${esc(f.obs)}</textarea></div></div>
    <div id="f-erro" class="alerta bad" hidden></div>
    <div class="linha-btn"><button class="btn pri" type="submit" name="acao" value="salvar">${icone('ok')}Salvar</button>${novo ? `<button class="btn" type="submit" name="acao" value="agendar">${icone('cal')}Salvar e agendar aula</button>` : ''}</div></form>`;
}
telas.nova = () => telaForm(null);
telas.editar = id => { const f = porId(estado.fichas, id); if (!f) return telas.pessoa(id); telaForm(f); };

/* ---------- Mais ---------- */
telas.mais = () => {
  topo({ titulo: 'Mais', sub: 'Cadastros e ferramentas' });
  const n = C.contarDados(estado), lix = estado.fichas.filter(f => f.excluidaEm).length;
  const it = (r, ic, t, s) => `<a class="item" href="#/${r}"><div class="av">${icone(ic)}</div><div class="tx"><b>${t}</b><small>${s}</small></div></a>`;
  $('#view').innerHTML = `<div class="menu">
    <div class="sec" style="margin:0 2px">Cadastros</div>
    ${it('redes', 'rede', 'Redes', plural(n.redes, 'Rede', 'Redes'))}${it('unidades', 'predio', 'Unidades', plural(n.unidades, 'Unidade', 'Unidades'))}${it('consolidadores', 'users', 'Consolidadores', plural(n.consolidadores, 'consolidador', 'consolidadores'))}
    <div class="sec" style="margin:10px 2px 0">Acompanhamento</div>
    ${it('aniversarios', 'bolo', 'Aniversários', 'Quem faz aniversário nos próximos dias')}${it('resumo', 'compart', 'Resumo da semana', 'Para copiar e colar no WhatsApp')}${it('alertas', 'alerta', 'Alertas', 'Sem aula, parados e sem consolidador')}
    <div class="sec" style="margin:10px 2px 0">Dados e ajustes</div>
    ${it('backup', 'disco', 'Backup e restauração', 'Exportar, importar e trocar de endereço')}${it('config', 'eng', 'Ajustes', 'Número de lições e avisos')}${it('lixeira', 'lixeira', 'Lixeira', plural(lix, 'ficha excluída', 'fichas excluídas'))}
    <div id="instalar"></div></div>
    <p class="rodape">Consolidação · Igreja M+UP<br>Seus dados ficam só neste aparelho.</p>`;
  mostrarInstalar();
};

function mostrarInstalar() {
  const el = $('#instalar'); if (!el) return;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (standalone) return;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  el.innerHTML = `<div class="sec" style="margin:10px 2px 0">Instalar</div>` + (promptInstalar
    ? `<button class="item" data-a="instalar" style="width:100%;text-align:left"><div class="av">${icone('baixar')}</div><div class="tx"><b>Instalar no celular</b><small>Fica como um app na tela inicial</small></div></button>`
    : `<div class="aviso-box">${ios ? 'No iPhone: toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.' : 'No Android: abra o menu do navegador (⋮) e toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.'}</div>`);
}
let promptInstalar = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptInstalar = e; if ($('#instalar')) mostrarInstalar(); });

/* ---------- Redes / Unidades / Consolidadores ---------- */
telas.redes = () => {
  topo({ titulo: 'Redes', sub: 'Grupos de Unidades', voltar: '/mais', acoes: `<button class="ib" data-a="rede-nova" aria-label="Nova Rede">${icone('plus')}</button>` });
  const st = C.estatisticas(estado, agora()).porRede;
  $('#view').innerHTML = estado.redes.length ? `<div class="lista">${ordenar(estado.redes).map(r => { const s = st.find(x => x.id === r.id); const nu = estado.unidades.filter(u => u.redeId === r.id).length;
    return `<button class="item" data-a="rede-editar" data-id="${r.id}" style="width:100%;text-align:left"><div class="av">${icone('rede', 'width="22" height="22"')}</div><div class="tx"><b>${esc(r.nome)}${r.ativo === false ? ' (inativa)' : ''}</b><small>${plural(nu, 'Unidade', 'Unidades')} · ${plural(s.total, 'pessoa', 'pessoas')}</small></div><div class="fim">${icone('edit', 'width="18" height="18"')}</div></button>`; }).join('')}</div>`
    : vazio('rede', 'Nenhuma Rede ainda', 'Crie a primeira Rede. Depois você coloca as Unidades dentro dela.', `<button class="btn pri" data-a="rede-nova">Nova Rede</button>`);
};
telas.unidades = () => {
  topo({ titulo: 'Unidades', sub: 'Pequenos grupos da igreja', voltar: '/mais', acoes: `<button class="ib" data-a="unidade-nova" aria-label="Nova Unidade">${icone('plus')}</button>` });
  const st = C.estatisticas(estado, agora()).porUnidade;
  if (!estado.unidades.length) { $('#view').innerHTML = vazio('predio', 'Nenhuma Unidade ainda', estado.redes.length ? 'Cadastre as Unidades e o líder de cada uma.' : 'Primeiro crie uma Rede, depois as Unidades.', estado.redes.length ? `<button class="btn pri" data-a="unidade-nova">Nova Unidade</button>` : `<a class="btn pri" href="#/redes">Criar Rede</a>`); return; }
  const grupos = ordenar(estado.redes).map(r => ({ r, us: ordenar(estado.unidades.filter(u => u.redeId === r.id)) })).filter(g => g.us.length);
  const orf = estado.unidades.filter(u => !porId(estado.redes, u.redeId));
  if (orf.length) grupos.push({ r: { nome: 'Sem Rede' }, us: orf });
  $('#view').innerHTML = grupos.map(g => `<div class="sec">${esc(g.r.nome)}</div><div class="lista">${g.us.map(u => { const s = st.find(x => x.id === u.id) || { total: 0 };
    return `<button class="item" data-a="unidade-editar" data-id="${u.id}" style="width:100%;text-align:left"><div class="av">${esc(iniciais(u.nome))}</div><div class="tx"><b>${esc(u.nome)}${u.ativo === false ? ' (inativa)' : ''}</b><small>Líder: ${esc(u.lider || '—')} · ${plural(s.total, 'pessoa', 'pessoas')}</small></div><div class="fim">${icone('edit', 'width="18" height="18"')}</div></button>`; }).join('')}</div>`).join('');
};
telas.consolidadores = () => {
  topo({ titulo: 'Consolidadores', sub: 'Quem acompanha as pessoas', voltar: '/mais', acoes: `<button class="ib" data-a="cons-novo" aria-label="Novo consolidador">${icone('plus')}</button>` });
  const st = C.estatisticas(estado, agora()).porConsolidador;
  $('#view').innerHTML = estado.consolidadores.length ? `<div class="lista">${ordenar(estado.consolidadores).map(c => { const s = st.find(x => x.id === c.id) || { total: 0, emConsolidacao: 0 };
    return `<div class="item"><button class="av" data-a="cons-editar" data-id="${c.id}" style="border:0">${esc(iniciais(c.nome))}</button><button class="tx" data-a="cons-editar" data-id="${c.id}" style="background:none;border:0;text-align:left;padding:0"><b>${esc(c.nome)}${c.ativo === false ? ' (inativo)' : ''}</b><small>${s.emConsolidacao} em consolidação · ${plural(s.total, 'pessoa', 'pessoas')}</small></button><div class="fim">${btnWA(c.telefone, '')}<button class="icb" data-a="cons-editar" data-id="${c.id}" aria-label="Editar">${icone('edit')}</button></div></div>`; }).join('')}</div>`
    : vazio('users', 'Nenhum consolidador ainda', 'Cadastre quem acompanha as pessoas.', `<button class="btn pri" data-a="cons-novo">Novo consolidador</button>`);
};

/* ---------- Aniversários ---------- */
telas.aniversarios = () => {
  topo({ titulo: 'Aniversários', sub: 'Próximos 30 dias', voltar: '/mais' });
  const l = C.aniversarios(estado, hoje(agora()), 30);
  $('#view').innerHTML = l.length ? `<div class="lista">${l.map(itemAniv).join('')}</div>` : vazio('bolo', 'Ninguém faz aniversário agora', 'Preencha a data de nascimento nas fichas para ver aqui.');
};

/* ---------- Resumo ---------- */
telas.resumo = () => {
  const h = hoje(agora()), ini = ui.semana || inicioSemana(h);
  topo({ titulo: 'Resumo da semana', sub: C.rotuloSemana(ini), voltar: '/mais' });
  const txt = C.resumoSemanal(estado, ini, agora());
  $('#view').innerHTML = `<div class="semanav"><button class="icb" data-a="semana-prev" aria-label="Semana anterior">${icone('voltar')}</button><div class="meio">${ini === inicioSemana(h) ? 'Esta semana' : 'Semana'}<small>${C.rotuloSemana(ini)}</small></div><button class="icb" data-a="semana-next" aria-label="Próxima semana" style="transform:scaleX(-1)">${icone('voltar')}</button></div>
    <div class="resumo" id="resumo-txt">${esc(txt)}</div>
    <div class="linha-btn"><button class="btn pri" data-a="copiar-resumo">${icone('copiar')}Copiar</button><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${icone('wa')}Enviar no WhatsApp</a></div>`;
};

/* ---------- Backup ---------- */
telas.backup = async () => {
  topo({ titulo: 'Backup', sub: 'Seus dados ficam neste aparelho', voltar: '/mais' });
  const n = C.contarDados(estado), ub = estado.config.ultimoBackup;
  let prev = null; try { prev = await idbGet('estado_anterior'); } catch { /* */ }
  let pers = null; try { pers = navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : null; } catch { /* */ }
  const podeCompartilhar = !!(navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.json', { type: 'application/json' })] }));
  $('#view').innerHTML = `<div class="card"><h2>${icone('disco', 'width="20" height="20"')} Seus dados agora</h2><div class="grade g2">${kpi(n.fichas, 'Fichas')}${kpi(n.unidades, 'Unidades')}${kpi(n.redes, 'Redes')}${kpi(n.consolidadores, 'Consolidadores')}</div>
    <p class="mini" style="margin:12px 0 0">${ub ? 'Último backup: ' + dataBR(soData(ub)) + ' às ' + new Date(ub).toTimeString().slice(0, 5) + '.' : 'Você ainda não fez backup.'}</p></div>
    <div class="card"><h2>Salvar uma cópia</h2><div class="linha-btn" style="margin-top:0"><button class="btn pri bloco" data-a="bk-baixar">${icone('baixar')}Baixar backup (JSON)</button>
    ${podeCompartilhar ? `<button class="btn bloco" data-a="bk-compartilhar">${icone('compart')}Enviar backup (WhatsApp, e-mail…)</button>` : ''}
    <button class="btn bloco" data-a="bk-copiar">${icone('copiar')}Copiar backup como texto</button></div>
    <p class="mini" style="margin:12px 0 6px">Planilhas (abrem no Excel ou Google Planilhas):</p><div class="linha-btn" style="margin-top:0"><button class="btn" data-a="csv-fichas">Fichas (CSV)</button><button class="btn" data-a="csv-aulas">Aulas (CSV)</button></div></div>
    <div class="card"><h2>Restaurar um backup</h2><p class="sub" style="margin:0 0 12px">Escolha o arquivo .json que você baixou antes. Você decide se junta com o que já tem ou se troca tudo.</p>
    <label class="btn bloco" style="cursor:pointer">${icone('subir')}Escolher arquivo de backup<input type="file" accept=".json,application/json" data-a-change="bk-arquivo" hidden></label>
    <details style="margin-top:12px"><summary class="sub" style="cursor:pointer">Ou cole o texto do backup</summary><textarea id="bk-texto" placeholder="Cole aqui o texto copiado" style="margin-top:8px"></textarea><button class="btn bloco" data-a="bk-colado" style="margin-top:8px">Restaurar do texto</button></details>
    ${prev ? `<button class="btn bloco" data-a="bk-desfazer" style="margin-top:12px">↩ Desfazer a última restauração</button>` : ''}</div>
    <div class="card"><h2>🔁 Vai mudar de endereço?</h2><p class="sub" style="margin:0 0 10px">Os dados ficam presos ao endereço (site) onde o app está aberto. Quando o app for para o domínio da igreja, o endereço novo começa vazio. Para levar tudo:</p>
    <ol class="sub" style="margin:0;padding-left:20px;line-height:1.7"><li>Aqui, toque em <b>Baixar backup (JSON)</b> (ou <b>Enviar backup</b> para você mesmo).</li><li>Abra o endereço novo e vá em <b>Mais › Backup</b>.</li><li>Toque em <b>Escolher arquivo de backup</b> e depois em <b>Substituir tudo</b>.</li><li>Confira as fichas. Só depois pare de usar o endereço antigo.</li></ol></div>
    <div class="card"><h2>Proteção</h2><p class="sub" style="margin:0 0 10px">${pers === true ? '✅ O navegador prometeu não apagar os dados sozinho.' : 'O navegador pode apagar os dados se faltar espaço. Peça proteção e, de qualquer jeito, faça backups.'}</p>${pers === true ? '' : `<button class="btn" data-a="persistir">Proteger os dados</button>`}</div>`;
};

/* ---------- Ajustes ---------- */
telas.config = () => {
  topo({ titulo: 'Ajustes', voltar: '/mais' });
  const perm = 'Notification' in window ? Notification.permission : 'indisponivel';
  $('#view').innerHTML = `<form data-form="config"><div class="card"><div class="campo"><label for="c-lic">Quantas lições tem a consolidação?</label><input id="c-lic" type="number" name="licoes" min="1" max="30" value="${estado.config.licoes}"><div class="dica">Padrão: 6. Em cada pessoa dá para acrescentar lições extras com o botão +.</div></div>
    <button class="btn pri" type="submit">Salvar</button></div></form>
    <div class="card"><h2>${icone('sino', 'width="20" height="20"')} Avisos de aula</h2><p class="sub" style="margin:0 0 12px">${perm === 'indisponivel' ? 'Este navegador não permite avisos. Os alertas aparecem dentro do app.' : 'Avisa pouco antes de cada aula marcada e de manhã quando há aula ou aniversário no dia. Funciona quando o app está aberto ou rodando em segundo plano no celular.'}</p>
    ${perm === 'indisponivel' ? '' : estado.config.notificacoes && perm === 'granted' ? `<span class="pill ok">Avisos ligados</span><div class="linha-btn"><button class="btn" data-a="notif-desligar">Desligar</button><button class="btn" data-a="notif-teste">Testar</button></div>` : perm === 'denied' ? `<div class="aviso-box warn">Os avisos estão bloqueados no navegador. Libere nas configurações do site para usar.</div>` : `<button class="btn pri" data-a="notif-ligar">Ligar avisos</button>`}</div>`;
};

/* ---------- Lixeira ---------- */
telas.lixeira = () => {
  topo({ titulo: 'Lixeira', sub: 'Fichas excluídas', voltar: '/mais' });
  const l = estado.fichas.filter(f => f.excluidaEm);
  $('#view').innerHTML = l.length ? `<p class="sub" style="margin:0 2px 12px">Nada some sozinho. Restaure ou apague de vez.</p><div class="lista">${l.map(f => `<div class="item"><div class="av">${esc(iniciais(f.nome))}</div><div class="tx"><b>${esc(f.nome)}</b><small>Excluída em ${dataBR(soData(f.excluidaEm))}</small></div><div class="fim"><button class="btn peq" data-a="ficha-restaurar" data-f="${f.id}">Restaurar</button><button class="icb" data-a="ficha-apagar" data-f="${f.id}" aria-label="Apagar de vez">${icone('lixo')}</button></div></div>`).join('')}</div>` : vazio('lixeira', 'Lixeira vazia');
};

/* ====================== AÇÕES ====================== */
const campoF = (rot, html, dica = '') => `<div class="campo"><label>${rot}</label>${html}${dica ? `<div class="dica">${dica}</div>` : ''}</div>`;
const agoraISO = () => new Date().toISOString();

function folhaRede(r) {
  folha(`<h3>${r ? 'Editar Rede' : 'Nova Rede'}</h3><form data-form="rede" data-id="${esc(r ? r.id : '')}" autocomplete="off">
    <div class="campo"><label for="r-nome">Nome da Rede</label><input id="r-nome" type="text" name="nome" value="${esc(r && r.nome)}" required placeholder="Ex.: Rede Pastor Jorge"></div>
    ${r ? `<label class="chip" style="margin-bottom:14px;display:inline-block"><input type="checkbox" name="inativo" ${r.ativo === false ? 'checked' : ''}><span>Rede inativa</span></label>` : ''}
    <div class="linha-btn"><button class="btn pri" type="submit">Salvar</button>${r ? `<button type="button" class="btn perigo" data-a="rede-excluir" data-id="${r.id}">Excluir</button>` : ''}<button type="button" class="btn" data-a="fechar">Cancelar</button></div></form>`);
}
function folhaUnidade(u) {
  folha(`<h3>${u ? 'Editar Unidade' : 'Nova Unidade'}</h3><form data-form="unidade" data-id="${esc(u ? u.id : '')}" autocomplete="off">
    <div class="campo"><label for="u-nome">Nome da Unidade</label><input id="u-nome" type="text" name="nome" value="${esc(u && u.nome)}" required placeholder="Ex.: Jerusalém"></div>
    <div class="campo"><label for="u-rede">Rede</label><select id="u-rede" name="redeId" required><option value="">Escolha a Rede</option>${ordenar(estado.redes).map(r => `<option value="${esc(r.id)}" ${u && u.redeId === r.id ? 'selected' : ''}>${esc(r.nome)}</option>`).join('')}</select></div>
    <div class="campo"><label for="u-lider">Líder da Unidade</label><input id="u-lider" type="text" name="lider" value="${esc(u && u.lider)}" placeholder="Nome do líder"></div>
    <div class="campo"><label for="u-tel">Telefone do líder (opcional)</label><input id="u-tel" type="tel" name="telefone" value="${esc(u && u.telefone)}" inputmode="tel"></div>
    ${u ? `<label class="chip" style="margin-bottom:14px;display:inline-block"><input type="checkbox" name="inativo" ${u.ativo === false ? 'checked' : ''}><span>Unidade inativa</span></label>` : ''}
    <div class="linha-btn"><button class="btn pri" type="submit">Salvar</button>${u ? `<button type="button" class="btn perigo" data-a="unidade-excluir" data-id="${u.id}">Excluir</button>` : ''}<button type="button" class="btn" data-a="fechar">Cancelar</button></div></form>`);
}
function folhaCons(c) {
  folha(`<h3>${c ? 'Editar consolidador' : 'Novo consolidador'}</h3><form data-form="cons" data-id="${esc(c ? c.id : '')}" autocomplete="off">
    <div class="campo"><label for="c-nome">Nome</label><input id="c-nome" type="text" name="nome" value="${esc(c && c.nome)}" required></div>
    <div class="campo"><label for="c-tel">Telefone (WhatsApp)</label><input id="c-tel" type="tel" name="telefone" value="${esc(c && c.telefone)}" inputmode="tel"></div>
    ${c ? `<label class="chip" style="margin-bottom:14px;display:inline-block"><input type="checkbox" name="inativo" ${c.ativo === false ? 'checked' : ''}><span>Consolidador inativo</span></label>` : ''}
    <div class="linha-btn"><button class="btn pri" type="submit">Salvar</button>${c ? `<button type="button" class="btn perigo" data-a="cons-excluir" data-id="${c.id}">Excluir</button>` : ''}<button type="button" class="btn" data-a="fechar">Cancelar</button></div></form>`);
}

function folhaAula({ fichaId = '', aulaId = '', dataPadrao = '' } = {}) {
  const ficha = porId(estado.fichas, fichaId), aula = ficha && (ficha.aulas || []).find(a => a.id === aulaId);
  const h = hoje(agora());
  const ini = ui.semana || inicioSemana(h);
  let d = aula ? soData(aula.quando) : dataPadrao || (h >= ini && h <= fimSemana(ini) ? h : ini);
  const hr = aula ? soHora(aula.quando) : ui.ultimaHora;
  const emC = ordenar(estado.fichas.filter(f => ativas(f) && (f.status === 'em_consolidacao' || f.id === fichaId)));
  if (!aula && !emC.length) { aviso('Cadastre uma pessoa em consolidação primeiro.'); return; }
  const p = ficha ? progresso(ficha, estado.config) : null;
  const cons = aula ? aula.consolidadorId : ficha ? ficha.consolidadorId : '';
  const nLic = Math.max(estado.config.licoes || 6, ...(ficha ? [p.total] : []));
  folha(`<h3>${aula ? 'Editar aula' : 'Agendar aula'}</h3><form data-form="aula" data-aula="${esc(aulaId)}" autocomplete="off">
    <div class="campo"><label for="a-pessoa">Pessoa</label>${ficha && aula ? `<input type="hidden" name="fichaId" value="${esc(ficha.id)}"><input type="text" value="${esc(ficha.nome)}" disabled>` : `<select id="a-pessoa" name="fichaId" required><option value="">Escolha a pessoa</option>${emC.map(f => `<option value="${esc(f.id)}" ${f.id === fichaId ? 'selected' : ''}>${esc(f.nome)}</option>`).join('')}</select>`}</div>
    <div class="linhaform"><div class="campo"><label for="a-data">Dia</label><input id="a-data" type="date" name="data" value="${esc(d)}" required></div><div class="campo"><label for="a-hora">Hora</label><input id="a-hora" type="time" name="hora" value="${esc(hr)}" required></div></div>
    <div class="campo"><label for="a-cons">Consolidador</label><select id="a-cons" name="consolidadorId"><option value="">Sem consolidador</option>${ordenar(estado.consolidadores).map(x => `<option value="${esc(x.id)}" ${x.id === cons ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select></div>
    <div class="campo"><label for="a-licao">Lição</label><select id="a-licao" name="licao"><option value="">A definir</option>${Array.from({ length: nLic }, (_, i) => i + 1).map(n => `<option value="${n}" ${(aula ? aula.licao : p && p.proxima) === n ? 'selected' : ''}>Lição ${n}</option>`).join('')}</select></div>
    ${aula ? `<div class="campo"><div class="rot">Situação</div><div class="chips">${Object.entries(AULA_STATUS).map(([k, v]) => `<label class="chip"><input type="radio" name="status" value="${k}" ${aula.status === k ? 'checked' : ''}><span>${v}</span></label>`).join('')}</div></div>` :
    `<div class="campo"><label class="chip"><input type="checkbox" name="repetir" id="a-rep"><span>Repetir toda semana</span></label><div id="a-rep-n" hidden style="margin-top:10px"><label for="a-qtd" class="mini">Por quantas semanas (no total)?</label><input id="a-qtd" type="number" name="semanas" min="2" max="12" value="6"></div></div>`}
    <div class="campo"><label for="a-obs">Observações</label><input id="a-obs" type="text" name="obs" value="${esc(aula && aula.obs)}"></div>
    <div class="linha-btn"><button class="btn pri" type="submit">${icone('ok')}Salvar</button>${aula ? `<button type="button" class="btn perigo" data-a="aula-excluir" data-f="${ficha.id}" data-id="${aula.id}">Excluir</button>` : ''}<button type="button" class="btn" data-a="fechar">Cancelar</button></div></form>`);
}

function folhaFeita(fichaId, aulaId) {
  const f = porId(estado.fichas, fichaId), a = (f.aulas || []).find(x => x.id === aulaId), p = progresso(f, estado.config);
  const sel = a.licao || p.proxima;
  folha(`<h3>Aula feita ✅</h3><p class="sub" style="margin-top:-6px">${esc(f.nome)} · ${dataCurta(soData(a.quando))}</p><form data-form="feita" data-f="${f.id}" data-id="${a.id}">
    <div class="campo"><div class="rot">Qual lição foi dada?</div><div class="licoes">${Array.from({ length: p.total + 1 }, (_, i) => i + 1).map(n => `<label class="chip"><input type="radio" name="licao" value="${n}" ${n === sel ? 'checked' : ''}><span style="min-width:46px;justify-content:center;border-radius:14px;padding:12px 0">${n}</span></label>`).join('')}<label class="chip"><input type="radio" name="licao" value="0"><span style="padding:12px 14px;border-radius:14px">Outra / nenhuma</span></label></div></div>
    <div class="linha-btn"><button class="btn pri" type="submit">${icone('ok')}Confirmar</button><button type="button" class="btn" data-a="fechar">Cancelar</button></div></form>`);
}

function folhaLicao(fichaId, n) {
  const f = porId(estado.fichas, fichaId), l = (f.licoes || []).find(x => x.n === n);
  folha(`<h3>Lição ${n}</h3><form data-form="licao" data-f="${f.id}" data-n="${n}"><div class="campo"><label for="l-data">Data em que foi feita</label><input id="l-data" type="date" name="data" value="${esc(l ? l.data : hoje(agora()))}" required></div>
    <div class="linha-btn"><button class="btn pri" type="submit">${icone('ok')}${l ? 'Salvar data' : 'Marcar como feita'}</button>${l ? `<button type="button" class="btn perigo" data-a="licao-desmarcar" data-f="${f.id}" data-n="${n}">Desmarcar</button>` : ''}<button type="button" class="btn" data-a="fechar">Cancelar</button></div></form>`);
}

function ofertaConcluir(f) {
  const p = progresso(f, estado.config);
  if (p.completo && f.status === 'em_consolidacao') aviso('Todas as lições feitas! 🎉', { rotulo: 'Concluir', fn: () => { setStatus(f.id, 'concluido'); } });
}
function setStatus(id, s) {
  const f = porId(estado.fichas, id); if (!f) return;
  f.status = s; f.dataConclusao = s === 'concluido' ? hoje(agora()) : null; f.atualizadoEm = agoraISO();
  commit('Situação: ' + STATUS[s]);
}
function marcarLicao(f, n, data) {
  f.licoes = f.licoes || [];
  const l = f.licoes.find(x => x.n === n);
  if (l) l.data = data; else f.licoes.push({ n, data });
  f.atualizadoEm = agoraISO();
}
function baixarArquivo(nome, texto, tipo) {
  const url = URL.createObjectURL(new Blob([texto], { type: tipo }));
  const a = document.createElement('a'); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
}
const stamp = () => hoje(agora());
function registrarBackup() { estado.config.ultimoBackup = agoraISO(); gravar(); }
async function copiarTexto(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch { /* fallback */ }
  const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch { /* */ } ta.remove(); return ok;
}

async function aplicarBackup(texto) {
  let novo;
  try { novo = C.lerBackup(texto); } catch (e) { aviso(e.message); return; }
  const n = C.contarDados(novo), a = C.contarDados(estado);
  folha(`<h3>Restaurar backup</h3><div class="aviso-box">O arquivo tem <b>${n.fichas}</b> fichas, <b>${n.unidades}</b> Unidades, <b>${n.redes}</b> Redes e <b>${n.consolidadores}</b> consolidadores.<br>Neste aparelho agora: <b>${a.fichas}</b> fichas.</div>
    <div class="linha-btn" style="flex-direction:column"><button class="btn pri bloco" id="bk-mesclar">Juntar com o que já tenho (recomendado)</button><button class="btn perigo bloco" id="bk-trocar">Substituir tudo pelo backup</button><button class="btn bloco" data-a="fechar">Cancelar</button></div>
    <p class="mini">Antes de mudar, o app guarda uma cópia do que você tem agora. Dá para desfazer em Backup.</p>`);
  const salvarAnterior = () => idbSet('estado_anterior', JSON.parse(JSON.stringify(estado))).catch(() => { });
  $('#bk-mesclar').onclick = async () => { await salvarAnterior(); const r = C.mesclar(estado, novo); estado = r.estado; fechar(); commit(`Pronto: ${r.adicionados} itens novos, ${r.atualizados} fichas atualizadas.`); };
  $('#bk-trocar').onclick = async () => { if (!confirm('Substituir TUDO pelo backup? O que existe agora será trocado (uma cópia fica guardada para desfazer).')) return; await salvarAnterior(); estado = novo; fechar(); commit('Backup restaurado.'); };
}

/* ---- Notificações ---- */
async function mostrarNotificacao(titulo, corpo, tag) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const opts = { body: corpo, tag, icon: 'icon-192.png', badge: 'icon-192.png' };
  try { const reg = await navigator.serviceWorker?.getRegistration(); if (reg) return reg.showNotification(titulo, opts); } catch { /* */ }
  try { new Notification(titulo, opts); } catch { /* */ }
}
function lerNotificadas() { try { return JSON.parse(localStorage.getItem('consolidacao:notif') || '{}'); } catch { return {}; } }
function checarLembretes() {
  if (!estado.config.notificacoes || !('Notification' in window) || Notification.permission !== 'granted') return;
  const ag = agora(), h = hoje(ag), notif = lerNotificadas();
  for (const k of Object.keys(notif)) if (notif[k] < somarDias(h, -3)) delete notif[k];
  const minAgora = ag.getHours() * 60 + ag.getMinutes();
  const aulasHoje = [];
  for (const f of estado.fichas.filter(ativas)) for (const a of (f.aulas || [])) if (a.status === 'agendada' && soData(a.quando) === h) aulasHoje.push({ f, a });
  for (const { f, a } of aulasHoje) {
    const [hh, mm] = (soHora(a.quando) || '00:00').split(':').map(Number), diff = hh * 60 + mm - minAgora;
    if (diff <= 30 && diff >= -10 && !notif['a' + a.id]) { notif['a' + a.id] = h; mostrarNotificacao('Aula de consolidação', `${f.nome} às ${soHora(a.quando)}`, 'a' + a.id); }
  }
  if (!notif['d' + h] && ag.getHours() >= 7) {
    const aniv = C.aniversarios(estado, h, 0), plano = C.planoSemana(estado, inicioSemana(h), ag);
    const partes = [];
    if (aulasHoje.length) partes.push(plano.aulas.length ? plural(aulasHoje.length, 'aula hoje', 'aulas hoje') : '');
    if (aniv.length) partes.push('🎂 ' + aniv.map(a => primeiroNome(a.ficha.nome)).join(', '));
    if (plano.faltam.length) partes.push(plural(plano.faltam.length, 'pessoa sem aula marcada', 'pessoas sem aula marcada'));
    if (partes.filter(Boolean).length) mostrarNotificacao('Bom dia! Consolidação M+UP', partes.filter(Boolean).join(' · '), 'd' + h);
    notif['d' + h] = h;
  }
  try { localStorage.setItem('consolidacao:notif', JSON.stringify(notif)); } catch { /* */ }
}

/* ====================== ROTEAMENTO ====================== */
function render() {
  const [, nome, arg] = (location.hash.slice(1) || '/inicio').split('/');
  const fn = telas[nome] || telas.inicio;
  fechar();
  Promise.resolve(fn(arg)).catch(e => { console.error(e); });
  abasHTML(telas[nome] ? nome : 'inicio');
}
let ultimaRota = '';
addEventListener('hashchange', () => {
  const r = (location.hash.slice(1) || '/inicio').split('/')[1];
  if (r !== ultimaRota) { scrollTo(0, 0); }
  ultimaRota = r; render();
});

/* ====================== EVENTOS ====================== */
const A = {
  fechar: () => fechar(),
  'aviso-acao': () => { $('#aviso').hidden = true; avisoAcao && avisoAcao(); },
  'limpar-filtros': () => { ui.f = { q: '', rede: '', unidade: '', consolidador: '', status: '', vai: '' }; render(); },
  'semana-prev': () => { ui.semana = somarDias(ui.semana || inicioSemana(hoje(agora())), -7); render(); },
  'semana-next': () => { ui.semana = somarDias(ui.semana || inicioSemana(hoje(agora())), 7); render(); },
  'semana-hoje': () => { ui.semana = null; render(); },
  'rede-nova': () => folhaRede(null), 'rede-editar': el => folhaRede(porId(estado.redes, el.dataset.id)),
  'unidade-nova': () => { if (!estado.redes.length) { aviso('Crie uma Rede primeiro.'); location.hash = '#/redes'; return; } folhaUnidade(null); },
  'unidade-editar': el => folhaUnidade(porId(estado.unidades, el.dataset.id)),
  'cons-novo': () => folhaCons(null), 'cons-editar': el => folhaCons(porId(estado.consolidadores, el.dataset.id)),
  'rede-excluir': el => {
    const id = el.dataset.id, uso = estado.unidades.filter(u => u.redeId === id).length;
    if (uso) { aviso(`Tem ${plural(uso, 'Unidade', 'Unidades')} nessa Rede. Marque como inativa ou mude as Unidades de Rede.`); return; }
    if (!confirm('Excluir esta Rede?')) return; estado.redes = estado.redes.filter(r => r.id !== id); fechar(); commit('Rede excluída.');
  },
  'unidade-excluir': el => {
    const id = el.dataset.id, uso = estado.fichas.filter(f => f.unidadeId === id).length;
    if (uso) { aviso(`${plural(uso, 'pessoa frequenta', 'pessoas frequentam')} essa Unidade. Marque como inativa em vez de excluir.`); return; }
    if (!confirm('Excluir esta Unidade?')) return; estado.unidades = estado.unidades.filter(u => u.id !== id); fechar(); commit('Unidade excluída.');
  },
  'cons-excluir': el => {
    const id = el.dataset.id, uso = estado.fichas.filter(f => f.consolidadorId === id).length + estado.fichas.reduce((s, f) => s + (f.aulas || []).filter(a => a.consolidadorId === id).length, 0);
    if (uso) { aviso('Esse consolidador está em fichas ou aulas. Marque como inativo em vez de excluir.'); return; }
    if (!confirm('Excluir este consolidador?')) return; estado.consolidadores = estado.consolidadores.filter(c => c.id !== id); fechar(); commit('Consolidador excluído.');
  },
  'aula-nova': el => folhaAula({ fichaId: el.dataset.id || '' }),
  'aula-editar': el => folhaAula({ fichaId: el.dataset.f, aulaId: el.dataset.id }),
  'aula-feita': el => folhaFeita(el.dataset.f, el.dataset.id),
  'aula-faltou': el => {
    const f = porId(estado.fichas, el.dataset.f), a = f.aulas.find(x => x.id === el.dataset.id);
    a.status = 'faltou'; f.atualizadoEm = agoraISO();
    const prox = somarDias(soData(a.quando), 7);
    commit(); aviso(`${primeiroNome(f.nome)} faltou.`, { rotulo: 'Reagendar', fn: () => folhaAula({ fichaId: f.id, dataPadrao: prox }) });
  },
  'aula-reabrir': el => { const f = porId(estado.fichas, el.dataset.f), a = f.aulas.find(x => x.id === el.dataset.id); a.status = 'agendada'; f.atualizadoEm = agoraISO(); commit('Aula voltou para agendada.'); },
  'aula-excluir': el => { if (!confirm('Excluir esta aula agendada?')) return; const f = porId(estado.fichas, el.dataset.f); f.aulas = f.aulas.filter(a => a.id !== el.dataset.id); f.atualizadoEm = agoraISO(); fechar(); commit('Aula excluída.'); },
  licao: el => folhaLicao(el.dataset.f, Number(el.dataset.n)),
  'licao-desmarcar': el => { const f = porId(estado.fichas, el.dataset.f); f.licoes = f.licoes.filter(l => l.n !== Number(el.dataset.n)); f.atualizadoEm = agoraISO(); fechar(); commit('Lição desmarcada.'); },
  status: el => setStatus(el.dataset.f, el.dataset.s),
  'ficha-excluir': el => { const f = porId(estado.fichas, el.dataset.f); if (!confirm(`Mover a ficha de ${f.nome} para a lixeira?`)) return; f.excluidaEm = agoraISO(); f.atualizadoEm = f.excluidaEm; location.hash = '#/pessoas'; commit('Ficha na lixeira.'); },
  'ficha-restaurar': el => { const f = porId(estado.fichas, el.dataset.f); delete f.excluidaEm; f.atualizadoEm = agoraISO(); commit('Ficha restaurada.'); },
  'ficha-apagar': el => { const f = porId(estado.fichas, el.dataset.f); if (!confirm(`Apagar DE VEZ a ficha de ${f.nome}? Isso não tem volta. (Faça um backup antes se tiver dúvida.)`)) return; estado.fichas = estado.fichas.filter(x => x.id !== f.id); commit('Ficha apagada.'); },
  'copiar-resumo': async () => { const ok = await copiarTexto($('#resumo-txt').textContent); aviso(ok ? 'Resumo copiado! Cole no WhatsApp.' : 'Não consegui copiar. Segure e selecione o texto.'); },
  'bk-baixar': () => { baixarArquivo(`consolidacao-mup-backup-${stamp()}.json`, C.exportarJSON(estado), 'application/json'); registrarBackup(); aviso('Backup baixado. Guarde bem o arquivo.'); setTimeout(render, 50); },
  'bk-compartilhar': async () => {
    const file = new File([C.exportarJSON(estado)], `consolidacao-mup-backup-${stamp()}.json`, { type: 'application/json' });
    try { await navigator.share({ files: [file], title: 'Backup Consolidação M+UP' }); registrarBackup(); render(); } catch { /* cancelado */ }
  },
  'bk-copiar': async () => { const ok = await copiarTexto(C.exportarJSON(estado)); if (ok) { registrarBackup(); render(); } aviso(ok ? 'Backup copiado. Cole em um lugar seguro.' : 'Não consegui copiar. Use o botão de baixar.'); },
  'csv-fichas': () => baixarArquivo(`fichas-consolidacao-${stamp()}.csv`, C.csvFichas(estado), 'text/csv;charset=utf-8'),
  'csv-aulas': () => baixarArquivo(`aulas-consolidacao-${stamp()}.csv`, C.csvAulas(estado), 'text/csv;charset=utf-8'),
  'bk-colado': () => { const t = $('#bk-texto').value.trim(); if (!t) { aviso('Cole o texto do backup primeiro.'); return; } aplicarBackup(t); },
  'bk-desfazer': async () => {
    const prev = await idbGet('estado_anterior'); if (!prev) return;
    if (!confirm('Voltar para os dados que você tinha antes da última restauração?')) return;
    await idbSet('estado_anterior', JSON.parse(JSON.stringify(estado))); estado = C.lerBackup(JSON.stringify(prev)); commit('Dados anteriores de volta.');
  },
  persistir: async () => { try { const ok = await navigator.storage.persist(); aviso(ok ? 'Dados protegidos.' : 'O navegador não aceitou agora. Faça backups.'); } catch { aviso('Não deu para pedir proteção.'); } render(); },
  instalar: async () => { if (!promptInstalar) return; promptInstalar.prompt(); await promptInstalar.userChoice.catch(() => { }); promptInstalar = null; render(); },
  'notif-ligar': async () => {
    const r = await Notification.requestPermission();
    if (r === 'granted') { estado.config.notificacoes = true; commit('Avisos ligados.'); mostrarNotificacao('Avisos ligados', 'Você vai receber lembretes das aulas.', 'teste'); } else aviso('Sem permissão, os avisos não funcionam.');
    render();
  },
  'notif-desligar': () => { estado.config.notificacoes = false; commit('Avisos desligados.'); },
  'notif-teste': () => mostrarNotificacao('Teste', 'Os avisos estão funcionando. 🙌', 'teste')
};
const AC = { 'bk-arquivo': async el => { const f = el.files[0]; if (!f) return; const t = await f.text(); el.value = ''; aplicarBackup(t); } };

document.addEventListener('click', e => {
  if (e.target.id === 'folha') return fechar();
  const el = e.target.closest('[data-a]');
  if (el && A[el.dataset.a]) { e.preventDefault(); A[el.dataset.a](el); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#folha').hidden) fechar(); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.filtro === 'q') { ui.f.q = t.value; $('#lista').innerHTML = listaPessoasHTML(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.filtro && t.dataset.filtro !== 'q') {
    ui.f[t.dataset.filtro] = t.value;
    if (t.dataset.filtro === 'rede' && ui.f.unidade) { const u = porId(estado.unidades, ui.f.unidade); if (t.value && u && u.redeId !== t.value) ui.f.unidade = ''; }
    render(); return;
  }
  if (t.dataset.aChange && AC[t.dataset.aChange]) AC[t.dataset.aChange](t);
  if (t.id === 'f-unidade') {
    const u = porId(estado.unidades, t.value), r = u && porId(estado.redes, u.redeId), l = $('#f-lider');
    $('#f-rede').innerHTML = r ? `Rede: <b>${esc(r.nome)}</b>` : 'A Rede e o líder são preenchidos sozinhos.';
    if (l && (l.value === '' || l.value === l.dataset.auto)) { l.value = u ? u.lider || '' : ''; }
    if (l) l.dataset.auto = u ? u.lider || '' : '';
  }
  if (t.id === 'f-cons' && t.value === '__novo__') {
    const nome = (prompt('Nome do novo consolidador:') || '').trim();
    if (!nome) { t.value = ''; return; }
    const c = { id: uid(), nome, telefone: '', ativo: true }; estado.consolidadores.push(c); gravar();
    const o = new Option(nome, c.id, true, true); t.insertBefore(o, t.lastElementChild); t.value = c.id;
  }
  if (t.id === 'a-rep') $('#a-rep-n').hidden = !t.checked;
  if (t.id === 'a-pessoa') { const f = porId(estado.fichas, t.value); if (f) { const p = progresso(f, estado.config); $('#a-licao').value = String(p.proxima <= $('#a-licao').options.length - 1 ? p.proxima : ''); if (f.consolidadorId) $('#a-cons').value = f.consolidadorId; } }
});

const val = (fd, k) => String(fd.get(k) ?? '').trim();
document.addEventListener('submit', e => {
  const form = e.target.closest('form[data-form]'); if (!form) return;
  e.preventDefault();
  const fd = new FormData(form), tipo = form.dataset.form, id = form.dataset.id;
  const erro = m => { const el = $('#f-erro'); if (el) { el.textContent = m; el.hidden = false; el.scrollIntoView({ block: 'center' }); } else aviso(m); };
  const agoraI = agoraISO();
  if (tipo === 'rede') {
    const nome = val(fd, 'nome'); if (!nome) return aviso('Escreva o nome da Rede.');
    if (id) { const r = porId(estado.redes, id); r.nome = nome; r.ativo = !fd.get('inativo'); } else estado.redes.push({ id: uid(), nome, ativo: true });
    fechar(); commit('Rede salva.');
  } else if (tipo === 'unidade') {
    const nome = val(fd, 'nome'), redeId = val(fd, 'redeId'); if (!nome || !redeId) return aviso('Preencha o nome e escolha a Rede.');
    const dados = { nome, redeId, lider: val(fd, 'lider'), telefone: val(fd, 'telefone') };
    if (id) { const u = porId(estado.unidades, id); Object.assign(u, dados, { ativo: !fd.get('inativo') }); } else estado.unidades.push({ id: uid(), ...dados, ativo: true });
    fechar(); commit('Unidade salva.');
  } else if (tipo === 'cons') {
    const nome = val(fd, 'nome'); if (!nome) return aviso('Escreva o nome.');
    if (id) { const c = porId(estado.consolidadores, id); Object.assign(c, { nome, telefone: val(fd, 'telefone'), ativo: !fd.get('inativo') }); } else estado.consolidadores.push({ id: uid(), nome, telefone: val(fd, 'telefone'), ativo: true });
    fechar(); commit('Consolidador salvo.');
  } else if (tipo === 'config') {
    const n = Math.min(30, Math.max(1, parseInt(fd.get('licoes'), 10) || 6)); estado.config.licoes = n; commit('Ajustes salvos.');
  } else if (tipo === 'ficha') {
    const nome = val(fd, 'nome'); if (!nome) return erro('Escreva o nome da pessoa.');
    const data = val(fd, 'data') || hoje(agoraI ? agora() : undefined);
    const dados = { data, nome, nascimento: val(fd, 'nascimento'), endereco: val(fd, 'endereco'), bairro: val(fd, 'bairro'), telefone: val(fd, 'telefone'), aceitouEm: val(fd, 'aceitouEm'), vaiFazer: fd.getAll('vaiFazer'), unidadeId: val(fd, 'unidadeId'), lider: val(fd, 'lider'), area: val(fd, 'area'), horario: val(fd, 'horario'), consolidadorId: val(fd, 'consolidadorId') === '__novo__' ? '' : val(fd, 'consolidadorId'), obs: val(fd, 'obs') };
    if (!id) {
      const dup = estado.fichas.find(f => ativas(f) && norm(f.nome) === norm(nome) && (!dados.telefone || !f.telefone || C.soDigitos(f.telefone) === C.soDigitos(dados.telefone)));
      if (dup && !confirm(`Já existe uma ficha de "${dup.nome}". Salvar mesmo assim?`)) return;
      const f = { id: uid(), ...dados, status: 'em_consolidacao', licoes: [], aulas: [], criadoEm: agoraI, atualizadoEm: agoraI };
      estado.fichas.push(f); gravar();
      location.hash = '#/pessoa/' + f.id; aviso('Ficha salva! 🙌');
      if (e.submitter && e.submitter.value === 'agendar') setTimeout(() => folhaAula({ fichaId: f.id }), 80);
    } else {
      const f = porId(estado.fichas, id), st = val(fd, 'status') || f.status;
      Object.assign(f, dados, { atualizadoEm: agoraI });
      if (st !== f.status) { f.status = st; f.dataConclusao = st === 'concluido' ? hoje(agora()) : null; }
      gravar(); location.hash = '#/pessoa/' + f.id; aviso('Ficha atualizada.'); render();
    }
  } else if (tipo === 'aula') {
    const fichaId = val(fd, 'fichaId'), f = porId(estado.fichas, fichaId);
    if (!f) return aviso('Escolha a pessoa.');
    const d = val(fd, 'data'), hr = val(fd, 'hora'); if (!d || !hr) return aviso('Escolha o dia e a hora.');
    ui.ultimaHora = hr; try { localStorage.setItem('consolidacao:hora', hr); } catch { /* */ }
    const base = { consolidadorId: val(fd, 'consolidadorId'), licao: parseInt(fd.get('licao'), 10) || null, obs: val(fd, 'obs') };
    f.aulas = f.aulas || [];
    const aulaId = form.dataset.aula;
    if (aulaId) {
      const a = f.aulas.find(x => x.id === aulaId), antes = a.status; Object.assign(a, base, { quando: `${d}T${hr}`, status: val(fd, 'status') || a.status });
      if (a.status === 'feita' && antes !== 'feita' && a.licao) marcarLicao(f, a.licao, d);
    } else {
      const n = fd.get('repetir') ? Math.min(12, Math.max(2, parseInt(fd.get('semanas'), 10) || 2)) : 1;
      for (let i = 0; i < n; i++) f.aulas.push({ id: uid(), quando: `${somarDias(d, 7 * i)}T${hr}`, status: 'agendada', ...base, licao: i === 0 ? base.licao : null });
    }
    if (!f.consolidadorId && base.consolidadorId) f.consolidadorId = base.consolidadorId;
    f.atualizadoEm = agoraI; fechar(); commit(aulaId ? 'Aula salva.' : 'Aula agendada. 📅');
  } else if (tipo === 'feita') {
    const f = porId(estado.fichas, form.dataset.f), a = f.aulas.find(x => x.id === form.dataset.id), n = parseInt(fd.get('licao'), 10) || null;
    a.status = 'feita'; a.licao = n; if (n) marcarLicao(f, n, soData(a.quando)); f.atualizadoEm = agoraI;
    fechar(); commit('Aula marcada como feita. ✅'); ofertaConcluir(f);
  } else if (tipo === 'licao') {
    const f = porId(estado.fichas, form.dataset.f); marcarLicao(f, Number(form.dataset.n), val(fd, 'data'));
    fechar(); commit('Lição marcada. ✅'); ofertaConcluir(f);
  }
});

/* ====================== INÍCIO ====================== */
(async function iniciar() {
  try { estado = await carregar(); } catch (e) { console.error(e); estado = C.estadoVazio(); }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(() => { });
  ultimaRota = (location.hash.slice(1) || '/inicio').split('/')[1];
  render();
  checarLembretes(); setInterval(checarLembretes, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { if ($('#folha').hidden && !/^#\/(nova|editar)/.test(location.hash)) render(); checarLembretes(); } });
  window.__app = { get estado() { return estado; } };
})();
