import { RecruiterProfileFacade } from '../facades/RecruiterProfileFacade';

export async function completeRecruiterProfile(session) {
  return new RecruiterProfileFacade(session).complete();
}
