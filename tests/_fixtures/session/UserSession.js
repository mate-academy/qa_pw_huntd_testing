/**
 * A window with one signed-in user.
 * Pages are not created in advance: the test takes the needed one through at(PageClass).
 * Repeated calls with the same class return the same object on the same tab.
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
