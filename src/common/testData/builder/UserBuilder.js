import { faker } from '@faker-js/faker';
import { SYMBOLS } from '../passwordRules';

const PASSWORD_LENGTH = 8;

const CHARACTER_GROUPS = [
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  'abcdefghijklmnopqrstuvwxyz',
  '0123456789',
  SYMBOLS,
];

export class UserBuilder {
  build() {
    const email = this.#validEmail();
    const password = this.#createPassword();

    return { email, password, repeatPassword: password };
  }

  #validEmail() {
    const stamp = faker.string.alphanumeric(8).toLowerCase();
    return `user.${stamp}@gmail.com`;
  }

  #createPassword() {
    const required = CHARACTER_GROUPS.map((chars) => faker.helpers.arrayElement([...chars]));
    const alphabet = CHARACTER_GROUPS.join('');
    const rest = Array.from(
      { length: PASSWORD_LENGTH - required.length },
      () => faker.helpers.arrayElement([...alphabet]),
    );

    return faker.helpers.shuffle([...required, ...rest]).join('');
  }
}
