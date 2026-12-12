import { RecruiterProfileFacade } from '../facades/RecruiterProfileFacade';

// Fill the company and contacts of the recruiter. Where the site will open next, is decided by the calling test.
export async function fillRecruiterProfile(session) {
  return new RecruiterProfileFacade(session).fill();
}

// Complete the company and contacts of the recruiter. The ideal candidate step is open at the end.
export async function completeRecruiterProfile(session) {
  return new RecruiterProfileFacade(session).complete();
}
