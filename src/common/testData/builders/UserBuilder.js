import { faker } from "@faker-js/faker";

export class UserBuilder {
  constructor() {
    const firstName = faker.person.firstName().replace(/[^a-z]/gi, "");
    const lastName = faker.person.lastName().replace(/[^a-z]/gi, "");

    this.user = {
      firstName,
      lastName,
      email:
        `${firstName}.${lastName}${faker.string.numeric(4)}@example.com`.toLowerCase(),
      password: faker.internet.password({ length: 12 }),
    };
  }

  withEmail(email) {
    this.user.email = email;
    return this;
  }

  withPassword(password) {
    this.user.password = password;
    return this;
  }

  withEmailWithoutAt() {
    this.user.email = this.user.email.replace("@", "");
    return this;
  }

  withEmailWithoutDomainDot() {
    const [name, domain] = this.user.email.split("@");
    const domainWithoutDot = domain.replace(".", "");
    this.user.email = `${name}@${domainWithoutDot}`;
    return this;
  }

  build() {
    return { ...this.user };
  }
}
