/**
 * Общий выбор шагов профиля: only, without и with.
 * only и without вместе запрещены: иначе without молча не работает.
 */
export class ProfileBuilder {
  #user;
  #only = null;
  #without = new Set();
  #overrides = {};
  #sections;
  #label;

  constructor(user, sections, label) {
    this.#user = user;
    this.#sections = sections;
    this.#label = label;
  }

  only(sections = []) {
    if (this.#without.size > 0) {
      throw new Error(`Use only() or without() for a ${this.#label} profile, not both`);
    }

    this.#only = new Set(this.#names(sections));

    return this;
  }

  without(sections = []) {
    if (this.#only) {
      throw new Error(`Use only() or without() for a ${this.#label} profile, not both`);
    }

    for (const section of this.#names(sections)) {
      this.#without.add(section);
    }

    return this;
  }

  with(overrides = {}) {
    this.#overrides = overrides;

    return this;
  }

  user() {
    return this.#user;
  }

  overrides() {
    return this.#overrides;
  }

  isEnabled(name) {
    if (this.#only) {
      return this.#only.has(name);
    }

    return !this.#without.has(name);
  }

  #names(sections) {
    const list = Array.isArray(sections) ? sections : [sections];

    for (const section of list) {
      if (!this.#sections.includes(section)) {
        throw new Error(`Unknown ${this.#label} section: ${section}`);
      }
    }

    return list;
  }
}
