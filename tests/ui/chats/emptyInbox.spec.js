import { LABEL, mark, test } from '../../_fixtures/index';
import { ChatsPage } from '../../../src/ui/pages/chats/ChatsPage';

const CANDIDATE_EMPTY = 'Here you will have conversations about hiring';
const RECRUITER_EMPTY = "You've contacted 0 candidates. We recommend reaching out to at least 10 candidates to get started";
const SEARCH_ENGINEERS = 'Search engineers';

// The text depends on the opened role. An account with two roles opens as a candidate.
const INBOXES = [
  {
    role: 'registered',
    users: ['registered'],
    text: CANDIDATE_EMPTY,
  },
  {
    role: 'candidate draft',
    users: ['candidateDraft'],
    text: CANDIDATE_EMPTY,
  },
  {
    role: 'candidate',
    users: ['candidate'],
    text: CANDIDATE_EMPTY,
  },
  {
    role: 'candidate and recruiter',
    users: ['candidateRecruiter'],
    text: CANDIDATE_EMPTY,
  },
  {
    role: 'recruiter draft',
    users: ['recruiterDraft'],
    text: RECRUITER_EMPTY,
    link: SEARCH_ENGINEERS,
  },
  {
    role: 'recruiter',
    users: ['recruiter'],
    text: RECRUITER_EMPTY,
    link: SEARCH_ENGINEERS,
  },
];

test.describe.configure({ timeout: 120_000 });

INBOXES.forEach(({ role, users, text, link }) => {
  test.describe(role, () => {
    test.use({ users });

    test(`A ${role} has no chats`, mark(LABEL.smoke), async ({ session }) => {
      const chats = session.at(ChatsPage);

      await chats.open();
      await chats.assertOpened();
      await chats.assertInboxEmpty({ text, link });
    });
  });
});
