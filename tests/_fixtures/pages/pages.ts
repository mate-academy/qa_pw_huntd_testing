/**
 * Page object для гостевого окна.
 * Все объекты делят встроенную фикстуру page: одна вкладка и никаких cookie.
 * Сценарий залогиненного пользователя берёт страницы из session, не отсюда.
 * Защищённая страница в этом окне уводит на /sign-in.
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
  /** Страница регистрации /sign-up. */
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },
  /** Страница входа /sign-in. */
  signInPage: async ({ page }, use) => {
    await use(new SignInPage(page));
  },
  /** Страница восстановления пароля /forgot-password. */
  forgotPasswordPage: async ({ page }, use) => {
    await use(new ForgotPasswordPage(page));
  },
  /** Выбор роли кандидата или рекрутера /choose-profile. */
  chooseProfilePage: async ({ page }, use) => {
    await use(new ChooseProfilePage(page));
  },
  /** Профиль кандидата /profile/candidate. Без cookie открывается sign-in. */
  candidateProfilePage: async ({ page }, use) => {
    await use(new CandidateProfilePage(page));
  },
  /** Ожидания кандидата /profile/candidate/job-expectations. Без cookie открывается sign-in. */
  jobExpectationsPage: async ({ page }, use) => {
    await use(new JobExpectationsPage(page));
  },
  /** Опыт кандидата /profile/candidate/experience. Без cookie открывается sign-in. */
  experiencePage: async ({ page }, use) => {
    await use(new ExperiencePage(page));
  },
  /** Bio кандидата /profile/candidate/bio. Без cookie открывается sign-in. */
  bioPage: async ({ page }, use) => {
    await use(new BioPage(page));
  },
  /** Контакты кандидата /profile/contacts?preview=candidate. Без cookie открывается sign-in. */
  contactsPage: async ({ page }, use) => {
    await use(new ContactsPage(page));
  },
  /** Отзыв кандидата /profile/feedback?preview=candidate. Без cookie открывается sign-in. */
  feedbackPage: async ({ page }, use) => {
    await use(new FeedbackPage(page));
  },
  /** Превью кандидата /profile-preview/candidate. Без cookie открывается sign-in. */
  candidatePreviewPage: async ({ page }, use) => {
    await use(new CandidatePreviewPage(page));
  },
  /** Профиль рекрутера /profile/recruiter. Без cookie открывается sign-in. */
  recruiterProfilePage: async ({ page }, use) => {
    await use(new RecruiterProfilePage(page));
  },
  /** Контакты рекрутера /profile/contacts?preview=recruiter. Без cookie открывается sign-in. */
  recruiterContactsPage: async ({ page }, use) => {
    await use(new RecruiterContactsPage(page));
  },
  /** Фильтры рекрутера /profile/perfect-candidate. Без cookie открывается sign-in. */
  perfectCandidatePage: async ({ page }, use) => {
    await use(new PerfectCandidatePage(page));
  },
  /** Превью рекрутера /profile-preview/recruiter. Без cookie открывается sign-in. */
  recruiterPreviewPage: async ({ page }, use) => {
    await use(new RecruiterPreviewPage(page));
  },
  /** Список кандидатов направления /developers/:slug. Открывается гостю. */
  developersPage: async ({ page }, use) => {
    await use(new DevelopersPage(page));
  },
  /** Список /candidates. Гостю фильтр закрыт. */
  candidatesPage: async ({ page }, use) => {
    await use(new CandidatesPage(page));
  },
  /** Настройки аккаунта /settings/social-profiles. Без cookie открывается sign-in. */
  accountSettingsPage: async ({ page }, use) => {
    await use(new AccountSettingsPage(page));
  },
});
