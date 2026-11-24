/**
 * Окно одного залогиненного пользователя.
 * Страницы заранее не создаются: тест берёт нужную через at(PageClass).
 * Повторный вызов с тем же классом возвращает тот же объект на той же вкладке.
 */
export class Session {
  #page;
  #userId;
  #pages = new Map();

  constructor(user, page, userId) {
    this.user = user;
    this.#page = page;
    this.#userId = userId;
  }

  at(PageClass) {
    let pageObject = this.#pages.get(PageClass);

    if (!pageObject) {
      pageObject = new PageClass(this.#page, this.#userId);
      this.#pages.set(PageClass, pageObject);
    }

    return pageObject;
  }
}
