import { faker } from '@faker-js/faker';
import { SYMBOLS } from '../passwordRules';

// Алфавиты разделены по типам символов. Выключенный тип не входит в набор,
// поэтому он не может случайно попасть в пароль.
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

// Пароль успешной регистрации, если тест не задал свои правила.
const DEFAULT_PASSWORD = {
  length: 8,
  upper: true,
  lower: true,
  digit: true,
  symbol: true,
};

// Билдер ничего не создаёт в with-методах: он только запоминает выбор.
// Объект пользователя появляется в build().
// Методы возвращают this, поэтому их можно вызывать цепочкой:
// new UserBuilder().withEmail('user@').build()
export class UserBuilder {
  #email;
  #passwordOptions;

  // Email из теста. Если шаг не вызывали, build() создаст случайный.
  withEmail(email) {
    this.#email = email;
    return this;
  }

  // Частичные правила дописываются поверх DEFAULT_PASSWORD.
  // withPassword({ length: 20 }) оставляет все типы символов включёнными.
  withPassword(options = {}) {
    this.#passwordOptions = { ...DEFAULT_PASSWORD, ...options };
    return this;
  }

  build() {
    // Правила из withPassword. Если шаг не вызывали, берётся копия правил по умолчанию.
    const options = this.#passwordOptions ?? { ...DEFAULT_PASSWORD };
    // Свой email из withEmail, иначе новый случайный.
    const email = this.#email ?? this.#validEmail();
    // Пароль собирается по этим правилам.
    const password = this.#createPassword(options);

    // Повтор совпадает с паролем. Объект, который тест подставляет в форму.
    return { email, password, repeatPassword: password };
  }

  #validEmail() {
    const stamp = faker.string.alphanumeric(8).toLowerCase();
    return `user.${stamp}@gmail.com`;
  }

  #createPassword({ length, upper, lower, digit, symbol }) {
    // В наборе остаются только включённые типы: [флаг, алфавит].
    const groups = [
      [upper, UPPER],
      [lower, LOWER],
      [digit, DIGITS],
      [symbol, SYMBOLS],
    ].filter(([enabled]) => enabled);

    if (!Number.isInteger(length) || length < 1) {
      throw new Error(`Password length must be a positive integer, received ${length}`);
    }

    if (groups.length === 0) {
      throw new Error('Password needs at least one character type');
    }

    // На каждый включённый тип нужен хотя бы один символ, поэтому длина не может быть меньше числа типов.
    if (length < groups.length) {
      throw new Error(
        `Password length ${length} is shorter than the ${groups.length} required character types`,
      );
    }

    // По одному символу из каждого включённого алфавита. Так требование точно выполнено,
    // даже если остаток пароля случайно набран из других типов.
    const required = groups.map(([, alphabet]) => faker.helpers.arrayElement([...alphabet]));
    // Остаток берётся только из включённых алфавитов.
    const alphabet = groups.map(([, chars]) => chars).join('');
    const rest = Array.from(
      { length: length - required.length },
      () => faker.helpers.arrayElement([...alphabet]),
    );

    // Иначе обязательные символы всегда стояли бы в начале строки.
    return faker.helpers.shuffle([...required, ...rest]).join('');
  }
}
