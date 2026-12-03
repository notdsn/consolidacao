import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../core.js';

test('semana começa no domingo', () => {
  assert.equal(C.inicioSemana('2026-12-03'), '2026-11-29');
  assert.equal(C.fimSemana('2026-12-03'), '2026-12-05');
});
test('link de WhatsApp', () => {
  assert.equal(C.linkWA('(21) 99876-1111'), 'https://wa.me/5521998761111');
  assert.equal(C.linkWA('abc'), '');
});
test('backup: exportar e importar', () => {
  const e = C.estadoVazio();
  e.redes.push({ id: 'r', nome: 'R' }); e.unidades.push({ id: 'u', nome: 'U', redeId: 'r', lider: 'L' });
  e.fichas.push({ id: 'f', nome: 'Ana', data: '2026-12-01', unidadeId: 'u', status: 'em_consolidacao', aulas: [], licoes: [] });
  const volta = C.lerBackup(C.exportarJSON(e));
  assert.equal(volta.fichas.length, 1);
  assert.throws(() => C.lerBackup('nada'));
});
test('alertas: sem aula e parado', () => {
  const e = C.estadoVazio();
  e.fichas.push({ id: 'f', nome: 'Ana', data: '2026-10-01', status: 'em_consolidacao', vaiFazer: ['Consolidação'], aulas: [], licoes: [{ n: 1, data: '2026-10-05' }], consolidadorId: 'c' });
  const t = C.alertas(e, new Date(2026, 11, 3)).map(a => a.tipo);
  assert.ok(t.includes('sem_aula') && t.includes('parado'));
});
test('mesclar não perde dados', () => {
  const a = C.estadoVazio(); a.fichas.push({ id: '1', nome: 'A', atualizadoEm: '1' });
  const b = C.estadoVazio(); b.fichas.push({ id: '2', nome: 'B' });
  assert.equal(C.mesclar(a, b).estado.fichas.length, 2);
});
