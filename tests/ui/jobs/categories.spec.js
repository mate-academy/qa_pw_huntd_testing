import { LABEL, mark, test } from '../../_fixtures/index';
import { JobsPage } from '../../../src/ui/pages/jobs/JobsPage';
import { JOB_CATEGORIES } from '../../../src/common/testData/jobCategories';

test.describe.configure({ timeout: 90_000 });

async function showCategories(session) {
  const jobs = session.at(JobsPage);

  await jobs.open();
  await jobs.assertOpened();
  await jobs.header.assertVisible();

  for (const category of JOB_CATEGORIES) {
    await jobs.showCategory(category);
  }
}

test.describe('candidate', () => {
  test.use({ users: ['candidate'] });

  test('Post a job is hidden', mark(LABEL.smoke), async ({ session }) => {
    const jobs = session.at(JobsPage);

    await jobs.open();
    await jobs.assertOpened();
    await jobs.header.assertVisible();
    await jobs.assertPostJobHidden();
  });

  test('Top companies opens the company list', mark(LABEL.smoke), async ({ session }) => {
    const jobs = session.at(JobsPage);

    await jobs.open();
    await jobs.openTopCompanies();
  });

  test('Backend, Frontend and Mobile show only their jobs', mark(LABEL.smoke), async ({ session }) => {
    await showCategories(session);
  });
});

test.describe('recruiter', () => {
  test.use({ users: ['recruiterDraft'] });

  test('Backend, Frontend and Mobile show only their jobs', mark(LABEL.smoke), async ({ session }) => {
    await showCategories(session);
  });
});
