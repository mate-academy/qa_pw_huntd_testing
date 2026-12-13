import { CandidateProfileFacade } from '../facades/CandidateProfileFacade';

export async function completeCandidateProfile(session) {
  return new CandidateProfileFacade(session).complete();
}
