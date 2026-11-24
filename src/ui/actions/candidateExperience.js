import { request } from '@playwright/test';
import { CandidateProfileApi } from '../../api/CandidateProfileApi';
import { VALID_PROFILE } from '../../common/testData/candidateProfile';
import { VALID_EXPECTATIONS } from '../../common/testData/jobExpectations';
import { ExperiencePage } from '../pages/profile/ExperiencePage';

/** Роль и ожидания уже сохранены: без них шаг Experience не показывает форму. */
export async function openExperience(session) {
  const context = await request.newContext({ storageState: session.user.storageState });

  try {
    const api = new CandidateProfileApi(context);
    const information = await api.updateInformation(VALID_PROFILE);
    api.expectInformationSaved(information, { position: VALID_PROFILE.position });
    const expectations = await api.update(VALID_EXPECTATIONS);
    api.expectSaved(expectations, { salary: VALID_EXPECTATIONS.salary });
  } finally {
    await context.dispose();
  }

  const experience = session.at(ExperiencePage);
  await experience.open();
  return experience;
}
  