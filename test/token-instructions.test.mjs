// Новый токен в роли агента сотрудника: человек не гадает, что вписать в форму выдачи, а получает от сессии ссылку
// с заполненными полями; токен в чат не просят. Ключевые фразы, чтобы правило не пропало при правке текста.
// Имена команд сверяет instructions-vs-cli (`token` там встроенная команда утилиты, как `login`).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n').replace(/\s+/g, ' ');

test('member-agent: поля токена называет сессия, человек получает ссылку; токен в чат не просят', () => {
  const t = read('roles/member-agent.md');

  assert.match(t, /## Новый токен: не заставляй человека гадать/);
  assert.match(t, /что вписать в форму, решаешь ты, а не он/);
  assert.ok(t.includes('pult token link --machine "ноутбук, дом" --name "Пул (Анна)" --direction JVX/POOL --profile pool'));
  assert.match(t, /Чего не знаешь — спроси одним вопросом: «Как назовём токен и машину\?»/);
  assert.match(t, /Перечисли человеку словами, что в ней стоит/);
  assert.match(t, /скопировать команду из окна «Токен выдан» и запустить её в терминале/);
  assert.match(t, /Токен и команду с токеном в чат не проси и не принимай/);
  assert.match(t, /отозвать этот токен на «Машинах» и выдать новый/);
  assert.ok(t.includes('pult --profile pool whoami'));
  assert.match(t, /человека нет в составе направления: это решает продакт/);
  // Запасной путь без команды: старая утилита или неизвестный адрес.
  assert.match(t, /назови поля словами: «Машины» → «Выдать токен»/);
});

test('README: после выдачи токена человек запускает готовую команду из окна', () => {
  const t = read('README.md');

  assert.match(t, /Окно «Токен выдан» покажет готовую команду входа/);
});
