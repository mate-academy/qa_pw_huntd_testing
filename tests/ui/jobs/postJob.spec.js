import { LABEL, mark, test } from '../../_fixtures/index';
import { JobsPage } from '../../../src/ui/pages/jobs/JobsPage';
import { JOB_CONTACT, JOB_LINK } from '../../../src/common/testData/jobPost';

test.describe.configure({ timeout: 90_000 });
test.use({ users: ['recruiter'] });

async function openManualJob(session) {
  const jobs = session.at(JobsPage);

  await jobs.open();
  await jobs.assertOpened();
  await jobs.header.assertVisible();
  await jobs.openManualJob();

  return jobs;
}

test('An empty job post keeps the fields required', mark(LABEL.normalNegative), async ({ session }) => {
  const jobs = await openManualJob(session);

  await jobs.form.submit();

  await jobs.form.assertRequired();
  await jobs.assertOpened();
});

test('A blank job post keeps the fields required', mark(LABEL.smoke), async ({ session }) => {
  const jobs = await openManualJob(session);

  await jobs.form.fill({ link: '  ', contact: '  ' });
  await jobs.form.submit();

  await jobs.form.assertRequired();
  await jobs.assertOpened();
});

test('A filled job post is sent for review', mark(LABEL.smoke), async ({ session }) => {
  const jobs = await openManualJob(session);

  await jobs.form.fill({ link: JOB_LINK, contact: JOB_CONTACT });
  await jobs.form.submit();

  await jobs.form.assertSentForReview();
});
