import { LABEL, mark, test } from '../../_fixtures/index';
import { HIRE_DIRECTIONS } from '../../../src/common/testData/hireDirections';
import { DevelopersPage } from '../../../src/ui/pages/developers/DevelopersPage';
import { CandidatesPage } from '../../../src/ui/pages/candidates/CandidatesPage';

const BACKEND = HIRE_DIRECTIONS.find((direction) => direction.slug === 'web3-backend');

// list: on /developers and /candidates without a direction, cards are visible only to a complete candidate
// and to an account with both roles. For a recruiter these pages crash, the check still waits for the list and the message.
const LOGGED_IN = [
  { name: 'registered', users: ['registered'], offer: 'create', list: false },
  { name: 'candidate draft', users: ['candidateDraft'], offer: 'create', list: false },
  { name: 'recruiter draft', users: ['recruiterDraft'], offer: 'activate', list: false },
  { name: 'candidate', users: ['candidate'], offer: 'create', list: true },
  { name: 'recruiter', users: ['recruiter'], offer: 'message', list: true },
  { name: 'candidate and recruiter', users: ['candidateRecruiter'], offer: 'message', list: true },
];

test.describe.configure({ timeout: 120_000 });

async function assertOffer(listing, offer) {
  await listing.openFirstChat();

  if (offer === 'signUp') {
    await listing.connection.assertSignUp();
  }

  if (offer === 'create') {
    await listing.connection.assertCreateRecruiter();
  }

  if (offer === 'activate') {
    await listing.connection.assertActivateRecruiter();
  }

  if (offer === 'message') {
    await listing.connection.assertComposer();
  }
}

async function assertUnfiltered(listing, visitor) {
  await listing.form.assertEmpty();

  if (visitor.offer === 'signUp') {
    await listing.assertSignUpWall();
    await listing.assertNoChats();
    return;
  }

  await listing.assertNoSignUpWall();
  await listing.form.assertCanChangeRole();

  if (visitor.list) {
    await assertOffer(listing, visitor.offer);
  } else {
    await listing.assertNoChats();
  }
}

test.describe('guest', () => {
  test('Backend Web3 keeps the filter and asks to sign up', mark(LABEL.smoke), async ({
    developersPage,
  }) => {
    await developersPage.openDirection(BACKEND.slug);
    await developersPage.assertDirection(BACKEND);
    await developersPage.assertSignUpWall();
    await assertOffer(developersPage, 'signUp');
  });

  test('Developers keeps an empty filter', mark(LABEL.smoke), async ({ developersPage }) => {
    await developersPage.open();
    await developersPage.assertOpened();
    await assertUnfiltered(developersPage, { offer: 'signUp' });
  });

  test('Candidates keeps an empty filter', mark(LABEL.smoke), async ({ candidatesPage }) => {
    await candidatesPage.open();
    await candidatesPage.assertOpened();
    await assertUnfiltered(candidatesPage, { offer: 'signUp' });
  });
});

for (const visitor of LOGGED_IN) {
  test.describe(visitor.name, () => {
    test.use({ users: visitor.users });

    test('Backend Web3 keeps the filter and opens a chat', mark(LABEL.smoke), async ({ session }) => {
      const developers = session.at(DevelopersPage);

      await developers.openDirection(BACKEND.slug);
      await developers.assertDirection(BACKEND);
      await developers.assertNoSignUpWall();
      await assertOffer(developers, visitor.offer);
    });

    test('Developers opens the candidate list', mark(LABEL.smoke), async ({ session }) => {
      const candidates = session.at(CandidatesPage);

      await session.at(DevelopersPage).open();
      await candidates.assertOpened();
      await assertUnfiltered(candidates, visitor);
    });

    test('Candidates opens the candidate list', mark(LABEL.smoke), async ({ session }) => {
      const candidates = session.at(CandidatesPage);

      await candidates.open();
      await candidates.assertOpened();
      await assertUnfiltered(candidates, visitor);
    });
  });
}
