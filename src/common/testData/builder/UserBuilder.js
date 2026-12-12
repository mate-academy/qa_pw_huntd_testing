import { faker } from '@faker-js/faker';
import { SYMBOLS } from '../passwordRules';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

const DEFAULT_PASSWORD = {
  length: 8,
  upper: true,
  lower: true,
  digit: true,
  symbol: true,
};

export class UserBuilder {
  #email;
  #passwordOptions;

  withEmail(email) {
    this.#email = email;
    return this;
  }

  withPassword(options = {}) {
    this.#passwordOptions = { ...DEFAULT_PASSWORD, ...options };
    return this;
  }

  build() {
    const options = this.#passwordOptions ?? { ...DEFAULT_PASSWORD };
    const email = this.#email ?? this.#validEmail();
    const password = this.#createPassword(options);

    return { email, password, repeatPassword: password };
  }

  #validEmail() {
    const stamp = faker.string.alphanumeric(8).toLowerCase();
    return `user.${stamp}@gmail.com`;
  }

  #createPassword({ length, upper, lower, digit, symbol }) {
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

    if (length < groups.length) {
      throw new Error(
        `Password length ${length} is shorter than the ${groups.length} required character types`,
      );
    }

    const required = groups.map(([, alphabet]) => faker.helpers.arrayElement([...alphabet]));
    const alphabet = groups.map(([, chars]) => chars).join('');
    const rest = Array.from(
      { length: length - required.length },
      () => faker.helpers.arrayElement([...alphabet]),
    );

    return faker.helpers.shuffle([...required, ...rest]).join('');
  }
}
