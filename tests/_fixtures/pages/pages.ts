import { test as base } from '@playwright/test';
import { SignUpPage } from '../../../src/ui/pages/auth/SignUpPage';
import { SignInPage } from '../../../src/ui/pages/auth/SignInPage';
import { ChooseProfilePage } from '../../../src/ui/pages/profile/ChooseProfilePage';
import { CandidateProfilePage } from '../../../src/ui/pages/profile/CandidateProfilePage';
import { BioPage } from '../../../src/ui/pages/profile/BioPage';
import { ContactsPage } from '../../../src/ui/pages/profile/ContactsPage';
import { FeedbackPage } from '../../../src/ui/pages/profile/FeedbackPage';
import { CandidatePreviewPage } from '../../../src/ui/pages/profile/CandidatePreviewPage';
import { RecruiterProfilePage } from '../../../src/ui/pages/profile/RecruiterProfilePage';
import { RecruiterContactsPage } from '../../../src/ui/pages/profile/RecruiterContactsPage';
import { RecruiterPreviewPage } from '../../../src/ui/pages/profile/RecruiterPreviewPage';

export const test = base.extend<{
  signUpPage: SignUpPage,
  signInPage: SignInPage,
  chooseProfilePage: ChooseProfilePage,
  candidateProfilePage: CandidateProfilePage,
  bioPage: BioPage,
  contactsPage: ContactsPage,
  feedbackPage: FeedbackPage,
  candidatePreviewPage: CandidatePreviewPage,
  recruiterProfilePage: RecruiterProfilePage,
  recruiterContactsPage: RecruiterContactsPage,
  recruiterPreviewPage: RecruiterPreviewPage,
}>({
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },
  signInPage: async ({ page }, use) => {
    await use(new SignInPage(page));
  },
  chooseProfilePage: async ({ page }, use) => {
    await use(new ChooseProfilePage(page));
  },
  candidateProfilePage: async ({ page }, use) => {
    await use(new CandidateProfilePage(page));
  },
  bioPage: async ({ page }, use) => {
    await use(new BioPage(page));
  },
  contactsPage: async ({ page }, use) => {
    await use(new ContactsPage(page));
  },
  feedbackPage: async ({ page }, use) => {
    await use(new FeedbackPage(page));
  },
  candidatePreviewPage: async ({ page }, use) => {
    await use(new CandidatePreviewPage(page));
  },
  recruiterProfilePage: async ({ page }, use) => {
    await use(new RecruiterProfilePage(page));
  },
  recruiterContactsPage: async ({ page }, use) => {
    await use(new RecruiterContactsPage(page));
  },
  recruiterPreviewPage: async ({ page }, use) => {
    await use(new RecruiterPreviewPage(page));
  },
});
