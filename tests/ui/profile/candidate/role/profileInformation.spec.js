import { LABEL, mark, test } from '../../../../_fixtures/index';
import { saveProfileInformation } from '../../../../../src/ui/actions/candidateProfile';
import { POSITION, ROLE, SKILLS } from '../../../../../src/common/testData/candidateProfile';
import { CandidateProfilePage } from '../../../../../src/ui/pages/profile/CandidateProfilePage';

const MINIMUM_SKILLS = SKILLS.slice(0, 5);

test('User sees an empty profile information form', mark(LABEL.smoke), async ({
  session,
}) => {
  const profile = session.at(CandidateProfilePage);

  await profile.open();
  await profile.assertOpened();
  await profile.header.assertVisible();
  await profile.assertVisible();
});

test('Guest is sent to sign in', mark(LABEL.criticalNegative), async ({
  candidateProfilePage,
  signInPage,
}) => {
  await candidateProfilePage.open();
  await candidateProfilePage.assertRedirectedToSignIn();
  await signInPage.assertVisible();
});

test.describe('Required fields', () => {
  test('Empty profile information stays required', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile);

    await profile.form.assertRequired();
    await profile.assertOpened();
  });

  test('Role and skills are required when only the position is filled', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, { position: POSITION });

    await profile.form.assertRoleAndSkillsRequired();
    await profile.assertOpened();
  });

  test('Position and skills are required when only a role is filled', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, { roles: [ROLE.frontend] });

    await profile.form.assertPositionAndSkillsRequired();
    await profile.assertOpened();
  });

  test('Position and role are required when only skills are filled', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, { skills: MINIMUM_SKILLS });

    await profile.form.assertPositionAndRoleRequired();
    await profile.assertOpened();
  });

  test('Skills are required when position and role are filled', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, { position: POSITION, roles: [ROLE.frontend] });

    await profile.form.assertSkillsRequired();
    await profile.assertOpened();
  });

  test('Blank position is rejected', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, {
      position: '   ',
      roles: [ROLE.frontend],
      skills: MINIMUM_SKILLS,
    });

    await profile.assertStayedOpen();
    await profile.form.assertPositionCannotBeBlank();
  });
});

test.describe('Skill limits', () => {
  test('Four skills do not continue', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, {
      position: POSITION,
      roles: [ROLE.frontend],
      skills: SKILLS.slice(0, 4),
    });

    await profile.form.assertSkillsRequired();
    await profile.assertOpened();
  });

  test('Five skills continue to job expectations', mark(LABEL.smoke), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, {
      position: POSITION,
      roles: [ROLE.frontend],
      skills: MINIMUM_SKILLS,
    });

    await profile.assertContinuedToExpectations();
  });

  test('Two roles and five skills continue to job expectations', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, {
      position: POSITION,
      roles: [ROLE.frontend, ROLE.backend],
      skills: MINIMUM_SKILLS,
    });

    await profile.assertContinuedToExpectations();
  });

  test('Saved profile information stays on return', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, {
      position: POSITION,
      roles: [ROLE.frontend, ROLE.backend],
      skills: MINIMUM_SKILLS,
    });
    await profile.assertContinuedToExpectations();

    await profile.open();
    await profile.form.assertPosition(POSITION);
    await profile.form.assertRoles([ROLE.frontend, ROLE.backend]);
    await profile.form.assertSkills(MINIMUM_SKILLS);
  });

  test('Six skills continue to job expectations', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, {
      position: POSITION,
      roles: [ROLE.frontend],
      skills: SKILLS.slice(0, 6),
    });

    await profile.assertContinuedToExpectations();
  });

  test('Fifteen skills continue to job expectations', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    test.setTimeout(60_000);
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, {
      position: POSITION,
      roles: [ROLE.frontend],
      skills: SKILLS.slice(0, 15),
    });

    await profile.assertContinuedToExpectations();
  });

  test('Sixteen skills are rejected', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    test.setTimeout(60_000);
    const profile = session.at(CandidateProfilePage);

    await saveProfileInformation(profile, {
      position: POSITION,
      roles: [ROLE.frontend],
      skills: SKILLS.slice(0, 16),
    });

    await profile.form.assertTooManySkills();
    await profile.assertOpened();
  });
});
