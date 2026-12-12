import { CandidateProfileFacade } from '../facades/CandidateProfileFacade';

// Complete all candidate steps from Role to feedback. The preview is open at the end.
export async function completeCandidateProfile(session) {
  return new CandidateProfileFacade(session).complete();
}
