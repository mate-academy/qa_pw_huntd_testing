import { LABEL, mark, test } from '../../_fixtures/index';
import { JobsPage } from '../../../src/ui/pages/jobs/JobsPage';
import { CandidatesPage } from '../../../src/ui/pages/candidates/CandidatesPage';

test.describe.configure({ timeout: 90_000 });

async function openCandidates(session) {
  const jobs = session.at(JobsPage);

  await jobs.open();
  await jobs.header.assertVisible();
  await jobs.header.clickCandidatesLink();
  await session.at(CandidatesPage).assertOpened();
}

test.describe('candidate', () => {
  test.use({ users: ['candidate'] });

  test('The candidates page opens from the header', mark(LABEL.smoke), async ({ session }) => {
    await openCandidates(session);
  });
});

test.describe('recruiter', () => {
  test.use({ users: ['recruiterDraft'] });

  test('The candidates page opens from the header', mark(LABEL.smoke), async ({ session }) => {
    await openCandidates(session);
  });
});
