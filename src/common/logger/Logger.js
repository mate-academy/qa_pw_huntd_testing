import { jsonStringifyPretty } from '../helpers/stringHelpers';

export class Logger {
  #currentLevel;

  constructor(level = 'info') {
    this.levels = ['debug', 'info', 'warn', 'error'];
    this.#currentLevel = this.levels.includes(level) ? level : 'info';
  }

  shouldLog(level) {
    return (
      this.levels.indexOf(level) >= this.levels.indexOf(this.#currentLevel)
    );
  }

  log(level, message) {
    if (!this.shouldLog(level)) {
      return;
    }

    const timestamp = new Date().toISOString();
    const line = `[${timestamp}] [${level.toUpperCase()}]: ${message}`;

    if (level === 'error') {
      console.error(line);
    } else if (level === 'warn') {
      console.warn(line);
    } else {
      console.log(line);
    }
  }

  debug(message) {
    this.log('debug', message);
  }

  info(message) {
    this.log('info', message);
  }

  warn(message) {
    this.log('warn', message);
  }

  error(message) {
    this.log('error', message);
  }

  getCurrentLevel() {
    return this.#currentLevel;
  }

  requestLog(requestType, url, options = null) {
    const message = this.#sendingLogText(requestType, url, options);

    this.debug(message);
  }

  responseLog(requestType, url, body = null, status = null) {
    const message = this.#receivingLogText(requestType, url, body, status);

    this.debug(message);
  }

  #sendingLogText(requestType, url, body = null) {
    const text = this.#apiLogMessage(requestType, url, body);

    return `==> Sending ${text}`;
  }

  #receivingLogText(requestType, url, body = null, status = null) {
    const text = this.#apiLogMessage(requestType, url, body);

    return `<== Received response status=${status} ${text}`;
  }

  #apiLogMessage(requestType, url, body = null) {
    if (body) {
      const bodyStr = jsonStringifyPretty(body);

      return `${requestType} on ${url} with ${bodyStr}`;
    } else {
      return `${requestType} on ${url}`;
    }
  }
}
