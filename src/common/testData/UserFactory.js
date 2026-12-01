import { faker } from '@faker-js/faker';

export class UserFactory {
  static createUser(overrides = {}) {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: `qa-${faker.string.uuid()}@example.com`,
      password: `Qa!${faker.string.alphanumeric(12)}1`,
      ...overrides,
    };
  }
}
