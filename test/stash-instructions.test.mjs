// Копилка проекта в роли агента сотрудника: идея, отзыв клиента и наблюдение уходят в копилку ТОГО проекта, о котором речь,
// а не личным сообщением продакту. Ключевые фразы, чтобы правило не пропало при правке текста.
// Имена команд и флагов сверяет instructions-vs-cli.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n').replace(/\s+/g, ' ');

test('member-agent: идеи и отзывы — в копилку проекта, о котором речь; чужой проект — сообщением его направлению', () => {
  const t = read('roles/member-agent.md');

  assert.match(t, /## Копилка: идеи, отзывы клиентов, наблюдения/);
  assert.ok(t.includes('pult stash add PLV idea'));
  assert.match(t, /--from "кто сказал"/);
  assert.match(t, /`idea` \(идея\), `feedback` \(отзыв клиента\), `observation` \(наблюдение\)/);
  assert.match(t, /--text-file/);
  assert.ok(t.includes('pult stash list --project PLV'));

  // Маршрутизация: проект идеи, а не проект текущей работы.
  assert.match(t, /Проект — тот, о котором идея, а не тот, в котором ты сейчас работаешь/);
  assert.match(t, /Идеи по разным проектам в одну запись не склеивай/);

  // Не участник: сообщением направлению, которое ведёт проект, и сказать человеку.
  assert.match(t, /Отказ «не участник проекта» \(код 5\)/);
  assert.ok(t.includes('pult who'));
  assert.match(t, /pult msg send "[^"]+" --to PLT\/DEV/);
  assert.match(t, /скажи человеку, куда ушло/);

  // Личным сообщением продакту идеи не шлют.
  assert.match(t, /не оставляй в чате и не шли личным сообщением продакту/);
  assert.match(t, /идеи и отзывы по другим проектам так не шли/);
});
