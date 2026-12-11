import { CandidateProfileFacade } from '../facades/CandidateProfileFacade';

/** Пройти все шаги кандидата от Role до отзыва. В конце открыто превью. */
export async function completeCandidateProfile(session) {
  return new CandidateProfileFacade(session).complete();
}
