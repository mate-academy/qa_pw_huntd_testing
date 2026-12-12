/**
 * Page objects for the guest window.
 * All objects share the built-in page fixture: one tab and no cookies.
 * The signed-in scenario takes pages from session, not from here.
 * The protected page in this window redirects to /sign-in.
 */
import { test as base } from '@playwright/test';
import { SignUpPage } from '../../../src/ui/pages/auth/SignUpPage';
import { SignInPage } from '../../../src/ui/pages/auth/SignInPage';
import { ForgotPasswordPage } from '../../../src/ui/pages/auth/ForgotPasswordPage';
import { ChooseProfilePage } from '../../../src/ui/pages/profile/ChooseProfilePage';
import { CandidateProfilePage } from '../../../src/ui/pages/profile/CandidateProfilePage';
import { JobExpectationsPage } from '../../../src/ui/pages/profile/JobExpectationsPage';
import { ExperiencePage } from '../../../src/ui/pages/profile/ExperiencePage';
import { BioPage } from '../../../src/ui/pages/profile/BioPage';
import { ContactsPage } from '../../../src/ui/pages/profile/ContactsPage';
import { FeedbackPage } from '../../../src/ui/pages/profile/FeedbackPage';
import { CandidatePreviewPage } from '../../../src/ui/pages/profile/CandidatePreviewPage';
import { RecruiterProfilePage } from '../../../src/ui/pages/profile/RecruiterProfilePage';
import { RecruiterContactsPage } from '../../../src/ui/pages/profile/RecruiterContactsPage';
import { PerfectCandidatePage } from '../../../src/ui/pages/profile/PerfectCandidatePage';
import { RecruiterPreviewPage } from '../../../src/ui/pages/profile/RecruiterPreviewPage';
import { DevelopersPage } from '../../../src/ui/pages/developers/DevelopersPage';
import { CandidatesPage } from '../../../src/ui/pages/candidates/CandidatesPage';
import { AccountSettingsPage } from '../../../src/ui/pages/settings/AccountSettingsPage';

export const test = base.extend<{
  signUpPage: SignUpPage,
  signInPage: SignInPage,
  forgotPasswordPage: ForgotPasswordPage,
  chooseProfilePage: ChooseProfilePage,
  candidateProfilePage: CandidateProfilePage,
  jobExpectationsPage: JobExpectationsPage,
  experiencePage: ExperiencePage,
  bioPage: BioPage,
  contactsPage: ContactsPage,
  feedbackPage: FeedbackPage,
  candidatePreviewPage: CandidatePreviewPage,
  recruiterProfilePage: RecruiterProfilePage,
  recruiterContactsPage: RecruiterContactsPage,
  perfectCandidatePage: PerfectCandidatePage,
  recruiterPreviewPage: RecruiterPreviewPage,
  developersPage: DevelopersPage,
  candidatesPage: CandidatesPage,
  accountSettingsPage: AccountSettingsPage,
}>({
  // Registration page /sign-up.
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },
  // Sign-in page /sign-in.
  signInPage: async ({ page }, use) => {
    await use(new SignInPage(page));
  },
  // Forgot password page /forgot-password.
  forgotPasswordPage: async ({ page }, use) => {
    await use(new ForgotPasswordPage(page));
  },
  // Choose role page /choose-profile.
  chooseProfilePage: async ({ page }, use) => {
    await use(new ChooseProfilePage(page));
  },
  // Candidate profile page /profile/candidate. Opens sign-in without cookies.
  candidateProfilePage: async ({ page }, use) => {
    await use(new CandidateProfilePage(page));
  },
  // Candidate expectations page /profile/candidate/job-expectations. Opens sign-in without cookies.
  jobExpectationsPage: async ({ page }, use) => {
    await use(new JobExpectationsPage(page));
  },
  // Candidate experience page /profile/candidate/experience. Opens sign-in without cookies.
  experiencePage: async ({ page }, use) => {
    await use(new ExperiencePage(page));
  },
  // Candidate bio page /profile/candidate/bio. Opens sign-in without cookies.
  bioPage: async ({ page }, use) => {
    await use(new BioPage(page));
  },
  // Candidate contacts page /profile/contacts?preview=candidate. Opens sign-in without cookies.
  contactsPage: async ({ page }, use) => {
    await use(new ContactsPage(page));
  },
  // Candidate feedback page /profile/feedback?preview=candidate. Opens sign-in without cookies.
  feedbackPage: async ({ page }, use) => {
    await use(new FeedbackPage(page));
  },
  // Candidate preview page /profile-preview/candidate. Opens sign-in without cookies.
  candidatePreviewPage: async ({ page }, use) => {
    await use(new CandidatePreviewPage(page));
  },
  // Recruiter profile page /profile/recruiter. Opens sign-in without cookies.
  recruiterProfilePage: async ({ page }, use) => {
    await use(new RecruiterProfilePage(page));
  },
  // Recruiter contacts page /profile/contacts?preview=recruiter. Opens sign-in without cookies.
  recruiterContactsPage: async ({ page }, use) => {
    await use(new RecruiterContactsPage(page));
  },
  // Recruiter perfect candidate page /profile/perfect-candidate. Opens sign-in without cookies.
  perfectCandidatePage: async ({ page }, use) => {
    await use(new PerfectCandidatePage(page));
  },
  // Recruiter preview page /profile-preview/recruiter. Opens sign-in without cookies.
  recruiterPreviewPage: async ({ page }, use) => {
    await use(new RecruiterPreviewPage(page));
  },
  // Developers page /developers/:slug. Opens for the guest.
  developersPage: async ({ page }, use) => {
    await use(new DevelopersPage(page));
  },
  // Candidates page /candidates. The guest's filter is closed.
  candidatesPage: async ({ page }, use) => {
    await use(new CandidatesPage(page));
  },
  // Account settings page /settings/social-profiles. Opens sign-in without cookies.
  accountSettingsPage: async ({ page }, use) => {
    await use(new AccountSettingsPage(page));
  },
});
