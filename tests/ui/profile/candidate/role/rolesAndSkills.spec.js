import { LABEL, mark, test } from '../../../../_fixtures/index';
import { ROLES, ROLE, SKILLS, EXTRA_SKILL } from '../../../../../src/common/testData/candidateProfile';
import { CandidateProfilePage } from '../../../../../src/ui/pages/profile/CandidateProfilePage';

const [javascript, typescript, python] = SKILLS;

test.describe('Desired roles', () => {
  test('Opening the field lists every role', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.openRoles();
    await profile.form.assertRoleOptions(ROLES);
  });

  test('A role can be found by part of its name', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.searchRoles('end');
    await profile.form.assertRoleOptions([ROLE.frontend, ROLE.backend]);
  });

  test('Role search ignores letter case', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.searchRoles('FrOnT');
    await profile.form.assertRoleOptions([ROLE.frontend]);
  });

  test('Unknown role has no matches', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.searchRoles('no-such-role');
    await profile.form.assertNoRoleOptions();
  });

  test('The same role cannot be selected twice', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.selectRole(ROLE.frontend);
    await profile.form.searchRoles('front');
    await profile.form.assertNoRoleOptions();
    await profile.form.assertRoles([ROLE.frontend]);
  });

  test('User can remove selected roles one by one', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.selectRole(ROLE.frontend);
    await profile.form.selectRole(ROLE.backend);
    await profile.form.selectRole(ROLE.qa);

    await profile.form.removeRole(ROLE.qa);
    await profile.form.assertRoles([ROLE.frontend, ROLE.backend]);

    await profile.form.removeRole(ROLE.backend);
    await profile.form.assertRoles([ROLE.frontend]);

    await profile.form.removeRole(ROLE.frontend);
    await profile.form.assertRoles([]);
  });

  test('User can clear all selected roles', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.selectRole(ROLE.frontend);
    await profile.form.selectRole(ROLE.backend);
    await profile.form.selectRole(ROLE.qa);
    await profile.form.clearRoles();
    await profile.form.assertRoles([]);
  });

  test('Typing next to a selected role stays in Desired roles', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.selectRole(ROLE.frontend);
    await profile.form.clickBesideSelectedRole();
    await profile.form.typeIntoFocusedField('mob');
    await profile.form.assertFocusedQuery({ roles: 'mob', skills: '' });
    await profile.form.assertRoleOptions([ROLE.mobile]);
  });

  test('Desired roles can be searched again from the end of the field', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.selectRole(ROLE.frontend);
    await profile.form.searchRoles('mob');
    await profile.form.assertRoleOptions([ROLE.mobile]);
    await profile.form.assertFocusedQuery({ roles: 'mob', skills: '' });
  });
});

test.describe('Core technical skills', () => {
  test('A skill can be found by its name', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.searchSkills(python);
    await profile.form.assertSkillOffered(python);
    await profile.form.assertSkillNotOffered(javascript);
  });

  test('Unknown skill has no matches', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.searchSkills('zzzznone');
    await profile.form.assertNoSkillOptions();
  });

  test('A skill option level with desired roles can be selected', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.selectRole(ROLE.frontend);
    await profile.form.selectSkillAlignedWithRoles('java');
  });

  test('The same skill cannot be selected twice', mark(LABEL.normalNegative), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.selectSkill(javascript);
    await profile.form.searchSkills(javascript);
    await profile.form.assertSkillNotOffered(javascript);
    await profile.form.assertSkills([javascript]);
  });

  test('User can remove selected skills one by one', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.selectSkill(javascript);
    await profile.form.selectSkill(typescript);
    await profile.form.selectSkill(python);

    await profile.form.removeSkill(python);
    await profile.form.assertSkills([javascript, typescript]);

    await profile.form.removeSkill(typescript);
    await profile.form.assertSkills([javascript]);

    await profile.form.removeSkill(javascript);
    await profile.form.assertSkills([]);
  });

  test('User can clear all selected skills', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    const profile = session.at(CandidateProfilePage);

    await profile.open();
    await profile.form.selectSkill(javascript);
    await profile.form.selectSkill(typescript);
    await profile.form.selectSkill(python);
    await profile.form.clearSkills();
    await profile.form.assertSkills([]);
  });

  test('Another skill can be selected when the field is already full', mark(LABEL.normalPositive), async ({
    session,
  }) => {
    test.setTimeout(60_000);
    const profile = session.at(CandidateProfilePage);

    await profile.open();

    for (const skill of SKILLS) {
      await profile.form.selectSkill(skill);
    }

    await profile.form.selectSkill(EXTRA_SKILL);
    await profile.form.assertSkills([...SKILLS, EXTRA_SKILL]);
  });
});
