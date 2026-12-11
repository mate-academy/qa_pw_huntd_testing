import { RecruiterProfileFacade } from '../facades/RecruiterProfileFacade';

/** Заполнить компанию и контакты рекрутера. Куда сайт откроет дальше, решает вызывающий тест. */
export async function fillRecruiterProfile(session) {
  return new RecruiterProfileFacade(session).fill();
}

/** Пройти компанию и контакты рекрутера. В конце открыт шаг идеального кандидата. */
export async function completeRecruiterProfile(session) {
  return new RecruiterProfileFacade(session).complete();
}
