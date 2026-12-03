// Lógica pura (sem DOM) do app de Consolidação · M+UP
export const VERSAO_DADOS = 1;
export const VAI_FAZER = ['Consolidação', 'Restart', 'Integração'];
export const STATUS = {
  em_consolidacao: 'Em consolidação',
  concluido: 'Concluído',
  parou: 'Parou'
};
export const AULA_STATUS = { agendada: 'Agendada', feita: 'Feita', faltou: 'Faltou' };
export const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
export const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));

export function estadoVazio() {
  return {
    versao: VERSAO_DADOS,
    criadoEm: new Date().toISOString(),
    config: { licoes: 6, notificacoes: false, ultimoBackup: null },
    redes: [], unidades: [], consolidadores: [], fichas: []
  };
}

/* ---------- datas (sempre texto local AAAA-MM-DD e AAAA-MM-DDTHH:mm) ---------- */
const p2 = n => String(n).padStart(2, '0');
export const dataTexto = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const hoje = (agora = new Date()) => dataTexto(agora);
export const horaAgora = (agora = new Date()) => `${p2(agora.getHours())}:${p2(agora.getMinutes())}`;
export const paraDate = s => { const [y, m, d] = String(s).slice(0, 10).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1, 12); };
export const somarDias = (s, n) => { const d = paraDate(s); d.setDate(d.getDate() + n); return dataTexto(d); };
export const difDias = (a, b) => Math.round((paraDate(a) - paraDate(b)) / 86400000); // a - b
export const inicioSemana = s => somarDias(s, -paraDate(s).getDay()); // domingo
export const fimSemana = s => somarDias(inicioSemana(s), 6);
export const diaSemana = s => DIAS[paraDate(s).getDay()];
export const dataBR = s => (s && /^\d{4}-\d{2}-\d{2}/.test(s)) ? `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}` : '';
export const dataCurta = s => (s && /^\d{4}-\d{2}-\d{2}/.test(s)) ? `${s.slice(8, 10)}/${s.slice(5, 7)}` : '';
export const soData = s => String(s || '').slice(0, 10);
export const soHora = s => String(s || '').slice(11, 16);
export function idade(nasc, ref = hoje()) {
  if (!nasc) return null;
  const n = paraDate(nasc), r = paraDate(ref);
  let a = r.getFullYear() - n.getFullYear();
  if (r.getMonth() < n.getMonth() || (r.getMonth() === n.getMonth() && r.getDate() < n.getDate())) a--;
  return a;
}
export const rotuloSemana = ini => `${dataCurta(ini)} a ${dataCurta(somarDias(ini, 6))}`;

/* ---------- telefone / WhatsApp ---------- */
export function soDigitos(t) { return String(t || '').replace(/\D/g, ''); }
export function telefoneWA(t) {
  let d = soDigitos(t).replace(/^0+/, '');
  if (d.length < 10) return '';
  if (d.length <= 11) d = '55' + d;
  return d;
}
export function linkWA(tel, texto) {
  const n = telefoneWA(tel);
  if (!n) return '';
  return `https://wa.me/${n}` + (texto ? `?text=${encodeURIComponent(texto)}` : '');
}
export function formatarTelefone(t) {
  const d = soDigitos(t);
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return t || '';
}

/* ---------- relações ---------- */
export const porId = (lista, id) => lista.find(x => x.id === id) || null;
export const ativas = f => !f.excluidaEm;

export function contexto(estado, ficha) {
  const unidade = porId(estado.unidades, ficha.unidadeId);
  const rede = unidade ? porId(estado.redes, unidade.redeId) : null;
  const consolidador = porId(estado.consolidadores, ficha.consolidadorId);
  return { unidade, rede, consolidador, lider: ficha.lider || (unidade && unidade.lider) || '' };
}

/* ---------- progresso das lições ---------- */
export function progresso(ficha, config) {
  const total = Math.max(config.licoes || 6, ...(ficha.licoes || []).map(l => l.n));
  const feitas = new Set((ficha.licoes || []).map(l => l.n));
  let proxima = 1; while (feitas.has(proxima)) proxima++;
  const datas = (ficha.licoes || []).map(l => l.data).filter(Boolean).sort();
  const ultimaLicao = datas.length ? datas[datas.length - 1] : null;
  return { total, feitas, qtd: feitas.size, proxima, ultimaLicao, completo: feitas.size >= (config.licoes || 6) };
}

export function aulasDaFicha(estado, fichaId) {
  return estado.fichas.length ? (porId(estado.fichas, fichaId)?.aulas || []) : [];
}

/* ---------- alertas ---------- */
export function alertas(estado, agora = new Date()) {
  const h = hoje(agora), lista = [];
  const semIni = inicioSemana(h), semFim = fimSemana(h);
  for (const f of estado.fichas.filter(ativas)) {
    if (f.status !== 'em_consolidacao') continue;
    if (!(f.vaiFazer || []).includes('Consolidação') && (f.vaiFazer || []).length) continue;
    const aulas = f.aulas || [];
    const futuras = aulas.filter(a => a.status === 'agendada' && soData(a.quando) >= h);
    const feitas = aulas.filter(a => a.status === 'feita').map(a => soData(a.quando)).sort();
    const ultimaAula = feitas.length ? feitas[feitas.length - 1] : null;
    const base = ultimaAula || f.data || h;
    if (!futuras.length && difDias(h, base) >= 14) {
      lista.push({ tipo: 'sem_aula', fichaId: f.id, dias: difDias(h, base), texto: `${f.nome}: sem aula há ${Math.floor(difDias(h, base) / 7)} semanas` });
    }
    const p = progresso(f, estado.config);
    const desde = p.ultimaLicao || f.data || h;
    if (!p.completo && difDias(h, desde) >= 21) {
      lista.push({ tipo: 'parado', fichaId: f.id, dias: difDias(h, desde), texto: `${f.nome}: parado na lição ${p.proxima} há ${Math.floor(difDias(h, desde) / 7)} semanas` });
    }
    if (!f.consolidadorId) lista.push({ tipo: 'sem_consolidador', fichaId: f.id, texto: `${f.nome}: sem consolidador` });
    for (const a of aulas) {
      if (a.status === 'agendada' && soData(a.quando) < h) {
        lista.push({ tipo: 'atrasada', fichaId: f.id, aulaId: a.id, texto: `${f.nome}: aula de ${dataCurta(soData(a.quando))} sem confirmação` });
      }
    }
  }
  void semIni; void semFim;
  return lista;
}

/* ---------- semana ---------- */
export function planoSemana(estado, ini, agora = new Date()) {
  const fim = somarDias(ini, 6), h = hoje(agora);
  const aulas = [];
  for (const f of estado.fichas.filter(ativas))
    for (const a of (f.aulas || [])) {
      const d = soData(a.quando);
      if (d >= ini && d <= fim) aulas.push({ aula: a, ficha: f });
    }
  aulas.sort((x, y) => x.aula.quando.localeCompare(y.aula.quando));
  const comAula = new Set(aulas.filter(x => x.aula.status !== 'faltou').map(x => x.ficha.id));
  const faltam = estado.fichas.filter(ativas).filter(f => f.status === 'em_consolidacao' && !comAula.has(f.id));
  const semana = {
    aulas,
    pendentes: aulas.filter(x => x.aula.status === 'agendada' && soData(x.aula.quando) < h),
    proximas: aulas.filter(x => x.aula.status === 'agendada' && soData(x.aula.quando) >= h),
    feitas: aulas.filter(x => x.aula.status === 'feita'),
    faltaram: aulas.filter(x => x.aula.status === 'faltou'),
    faltam
  };
  return semana;
}

/* ---------- aniversários ---------- */
export function aniversarios(estado, ref = hoje(), dias = 30) {
  const out = [];
  const r = paraDate(ref);
  for (const f of estado.fichas.filter(ativas)) {
    if (!f.nascimento) continue;
    const [, m, d] = f.nascimento.split('-').map(Number);
    if (!m || !d) continue;
    let alvo = new Date(r.getFullYear(), m - 1, d, 12);
    if (alvo < r) alvo = new Date(r.getFullYear() + 1, m - 1, d, 12);
    const faltam = Math.round((alvo - r) / 86400000);
    if (faltam <= dias) out.push({ ficha: f, faltam, data: dataTexto(alvo), idade: alvo.getFullYear() - Number(f.nascimento.slice(0, 4)) });
  }
  return out.sort((a, b) => a.faltam - b.faltam || a.ficha.nome.localeCompare(b.ficha.nome));
}

/* ---------- estatísticas ---------- */
export function estatisticas(estado, agora = new Date()) {
  const h = hoje(agora), mes = h.slice(0, 7), semIni = inicioSemana(h);
  const fs = estado.fichas.filter(ativas);
  const conta = lista => ({
    total: lista.length,
    mes: lista.filter(f => (f.data || '').slice(0, 7) === mes).length,
    semana: lista.filter(f => f.data >= semIni && f.data <= h).length
  });
  const st = {
    geral: conta(fs),
    igreja: conta(fs.filter(f => f.aceitouEm === 'Igreja')),
    unidade: conta(fs.filter(f => f.aceitouEm === 'Unidade')),
    semInfo: fs.filter(f => !f.aceitouEm).length,
    vaiFazer: Object.fromEntries(VAI_FAZER.map(v => [v, fs.filter(f => (f.vaiFazer || []).includes(v)).length])),
    status: Object.fromEntries(Object.keys(STATUS).map(s => [s, fs.filter(f => f.status === s).length]))
  };
  const grupo = (chave, itens) => itens.map(it => {
    const l = fs.filter(f => chave(f) === it.id);
    return { id: it.id, nome: it.nome, ativo: it.ativo !== false, total: l.length, mes: l.filter(f => (f.data || '').slice(0, 7) === mes).length,
      emConsolidacao: l.filter(f => f.status === 'em_consolidacao').length, concluidos: l.filter(f => f.status === 'concluido').length };
  });
  const redeDe = f => { const u = porId(estado.unidades, f.unidadeId); return u ? u.redeId : null; };
  st.porRede = grupo(redeDe, estado.redes);
  st.porUnidade = grupo(f => f.unidadeId, estado.unidades).map(u => ({ ...u, rede: porId(estado.redes, porId(estado.unidades, u.id).redeId)?.nome || '' }));
  st.porConsolidador = grupo(f => f.consolidadorId, estado.consolidadores);
  st.semUnidade = fs.filter(f => !f.unidadeId).length;
  st.semConsolidador = fs.filter(f => !f.consolidadorId).length;
  st.semanas = [];
  for (let i = 7; i >= 0; i--) {
    const ini = somarDias(semIni, -7 * i), fim = somarDias(ini, 6);
    st.semanas.push({ ini, rotulo: dataCurta(ini), n: fs.filter(f => f.data >= ini && f.data <= fim).length });
  }
  return st;
}

/* ---------- resumo semanal (WhatsApp) ---------- */
export function resumoSemanal(estado, ini, agora = new Date()) {
  const fim = somarDias(ini, 6), h = hoje(agora);
  const fs = estado.fichas.filter(ativas);
  const novas = fs.filter(f => f.data >= ini && f.data <= fim);
  const plano = planoSemana(estado, ini, agora);
  const concl = fs.filter(f => f.status === 'concluido' && f.dataConclusao && f.dataConclusao >= ini && f.dataConclusao <= fim);
  const aniv = aniversarios(estado, ini < h ? h : ini, 7);
  const al = alertas(estado, agora);
  const nomes = l => l.map(f => `• ${f.nome}`).join('\n');
  const L = [];
  L.push(`*Resumo da Consolidação · M+UP*`);
  L.push(`Semana de ${dataBR(ini)} a ${dataBR(fim)}`);
  L.push('');
  L.push(`🙌 *Aceitaram Jesus:* ${novas.length}` + (novas.length ? ` (Igreja: ${novas.filter(f => f.aceitouEm === 'Igreja').length} · Unidade: ${novas.filter(f => f.aceitouEm === 'Unidade').length})` : ''));
  if (novas.length) L.push(nomes(novas));
  L.push('');
  L.push(`📖 *Aulas de consolidação*`);
  L.push(`Feitas: ${plano.feitas.length} · Faltaram: ${plano.faltaram.length} · Ainda por vir: ${plano.proximas.length}` + (plano.pendentes.length ? ` · Sem confirmação: ${plano.pendentes.length}` : ''));
  if (plano.faltam.length) { L.push(''); L.push(`⚠️ *Sem aula marcada nesta semana (${plano.faltam.length}):*`); L.push(nomes(plano.faltam)); }
  if (concl.length) { L.push(''); L.push(`🎓 *Concluíram a consolidação:* ${concl.length}`); L.push(nomes(concl)); }
  const emC = fs.filter(f => f.status === 'em_consolidacao').length;
  L.push(''); L.push(`👥 *Em consolidação agora:* ${emC}`);
  const atencao = al.filter(a => a.tipo === 'sem_aula' || a.tipo === 'parado');
  if (atencao.length) { L.push(''); L.push(`🔔 *Precisam de atenção:*`); atencao.forEach(a => L.push(`• ${a.texto}`)); }
  if (aniv.length) { L.push(''); L.push(`🎂 *Aniversariantes:*`); aniv.forEach(a => L.push(`• ${a.ficha.nome} (${dataCurta(a.data)})`)); }
  return L.join('\n');
}

/* ---------- CSV ---------- */
const celula = v => { const s = v == null ? '' : String(v); return /[";\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
export function csvFichas(estado) {
  const cab = ['Data da ficha', 'Nome', 'Nascimento', 'Endereço', 'Bairro', 'Telefone', 'Aceitou Jesus em', 'Vai fazer', 'Rede', 'Unidade', 'Líder da Unidade', 'Área para oração', 'Melhor horário para visita', 'Consolidador', 'Situação', 'Lições feitas', 'Última lição', 'Aulas feitas', 'Observações', 'Excluída'];
  const linhas = [cab];
  for (const f of estado.fichas) {
    const c = contexto(estado, f), p = progresso(f, estado.config);
    linhas.push([dataBR(f.data), f.nome, dataBR(f.nascimento), f.endereco, f.bairro, f.telefone, f.aceitouEm, (f.vaiFazer || []).join(' / '), c.rede?.nome, c.unidade?.nome, c.lider, f.area, f.horario, c.consolidador?.nome, STATUS[f.status] || f.status, [...p.feitas].sort((a, b) => a - b).join(','), dataBR(p.ultimaLicao), (f.aulas || []).filter(a => a.status === 'feita').length, f.obs, f.excluidaEm ? 'sim' : '']);
  }
  return '\ufeff' + linhas.map(l => l.map(celula).join(';')).join('\r\n');
}
export function csvAulas(estado) {
  const linhas = [['Pessoa', 'Data', 'Hora', 'Dia', 'Lição', 'Consolidador', 'Situação', 'Observações']];
  for (const f of estado.fichas) for (const a of (f.aulas || [])) {
    linhas.push([f.nome, dataBR(soData(a.quando)), soHora(a.quando), diaSemana(soData(a.quando)), a.licao || '', porId(estado.consolidadores, a.consolidadorId)?.nome || '', AULA_STATUS[a.status] || a.status, a.obs || '']);
  }
  return '\ufeff' + linhas.map(l => l.map(celula).join(';')).join('\r\n');
}
export function csvSimples(cab, linhas) { return '\ufeff' + [cab, ...linhas].map(l => l.map(celula).join(';')).join('\r\n'); }

/* ---------- backup (JSON) ---------- */
export function exportarJSON(estado) {
  return JSON.stringify({ app: 'consolidacao-mup', exportadoEm: new Date().toISOString(), dados: estado }, null, 1);
}
export function lerBackup(texto) {
  let obj;
  try { obj = JSON.parse(texto); } catch { throw new Error('Esse arquivo não é um backup válido.'); }
  const d = obj && obj.app === 'consolidacao-mup' ? obj.dados : obj;
  if (!d || typeof d !== 'object' || !Array.isArray(d.fichas) || !Array.isArray(d.redes) || !Array.isArray(d.unidades)) throw new Error('Esse arquivo não parece ser um backup deste app.');
  const e = estadoVazio();
  e.criadoEm = d.criadoEm || e.criadoEm;
  e.config = { ...e.config, ...(d.config || {}) };
  e.redes = d.redes; e.unidades = d.unidades; e.consolidadores = Array.isArray(d.consolidadores) ? d.consolidadores : [];
  e.fichas = d.fichas.map(f => ({ vaiFazer: [], licoes: [], aulas: [], status: 'em_consolidacao', ...f }));
  return e;
}
export function mesclar(atual, novo) {
  const out = JSON.parse(JSON.stringify(atual));
  let add = 0, upd = 0;
  for (const k of ['redes', 'unidades', 'consolidadores', 'fichas']) {
    const mapa = new Map(out[k].map(x => [x.id, x]));
    for (const x of novo[k]) {
      const ex = mapa.get(x.id);
      if (!ex) { out[k].push(x); add++; }
      else if (k === 'fichas' ? (x.atualizadoEm || '') > (ex.atualizadoEm || '') : false) { Object.assign(ex, x); upd++; }
    }
  }
  return { estado: out, adicionados: add, atualizados: upd };
}

export function contarDados(e) {
  return { redes: e.redes.length, unidades: e.unidades.length, consolidadores: e.consolidadores.length, fichas: e.fichas.filter(ativas).length };
}
