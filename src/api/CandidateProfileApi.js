import { expect } from '../common/helpers/pw';
import { BaseApi } from './BaseApi';

const UPDATE_PROFILE_INFORMATION = `
  mutation updateCandidateProfile(
    $position: String
    $specializationsIds: [Int!]
    $technologiesIds: [Int!]
  ) {
    updateCandidateProfile(
      position: $position
      specializationsIds: $specializationsIds
      technologiesIds: $technologiesIds
    ) {
      id
      position
      status
    }
  }
`;

const LATEST_CANDIDATE_PROFILE = `
  query latestCandidateProfile {
    latestCandidateProfile {
      id
      status
      position
      achievements
      salary
    }
  }
`;

const UPDATE_CANDIDATE_PROFILE = `
  mutation updateCandidateProfile(
    $salary: Float
    $jobExperienceId: Int
    $englishLevelId: Int
    $cities: [CandidateProfileCityInput!]
    $employmentLocationsIds: [Int!]
  ) {
    updateCandidateProfile(
      salary: $salary
      jobExperienceId: $jobExperienceId
      englishLevelId: $englishLevelId
      cities: $cities
      employmentLocationsIds: $employmentLocationsIds
    ) {
      id
      salary
      status
    }
  }
`;

const UPDATE_BIO = `
  mutation updateCandidateProfile($achievements: String, $workExpectations: String) {
    updateCandidateProfile(
      achievements: $achievements
      workExpectations: $workExpectations
    ) {
      id
      status
      achievements
      workExpectations
    }
  }
`;

export class CandidateProfileApi extends BaseApi {
  async updateInformation(variables = {}) {
    return await this.step('Update profile information', async () => {
      return await this.graphql(UPDATE_PROFILE_INFORMATION, variables);
    });
  }

  async update(variables = {}) {
    return await this.step('Update candidate profile', async () => {
      return await this.graphql(UPDATE_CANDIDATE_PROFILE, variables);
    });
  }

  async updateBio(variables = {}) {
    return await this.step('Update candidate bio', async () => {
      return await this.graphql(UPDATE_BIO, variables);
    });
  }

  async latest() {
    return await this.step('Read latest candidate profile', async () => {
      return await this.graphql(LATEST_CANDIDATE_PROFILE);
    });
  }

  expectInformationSaved({ status, body }, { position }) {
    this.expectSucceeded(status, body);
    const profile = this.payloadOf(body, 'updateCandidateProfile');
    expect(profile.position).toBe(position);
    expect(profile.status).toBe('DRAFT');
  }

  expectMissing({ status, body }) {
    this.expectSucceeded(status, body);
    expect(this.payloadOf(body, 'latestCandidateProfile')).toBeNull();
  }

  expectDraft({ status, body }, expected = {}) {
    this.expectSucceeded(status, body);
    const profile = this.payloadOf(body, 'latestCandidateProfile');
    expect(profile.status).toBe('DRAFT');

    for (const [key, value] of Object.entries(expected)) {
      expect(profile[key]).toEqual(value);
    }
  }

  expectBioSaved({ status, body }, { achievements }) {
    this.expectSucceeded(status, body);
    const profile = this.payloadOf(body, 'updateCandidateProfile');
    expect(profile.achievements).toBe(achievements);
    expect(profile.status).toBe('DRAFT');
  }

  expectNotInteger(body) {
    expect(this.payloadOf(body, 'updateCandidateProfile')).toBeNull();
    expect(body.errors?.[0]?.message ?? '').toContain('Int cannot represent non-integer value');
  }

  expectSaved({ status, body }, { salary }) {
    this.expectSucceeded(status, body);
    const profile = this.payloadOf(body, 'updateCandidateProfile');
    expect(profile.salary).toBe(salary);
    expect(profile.status).toBe('DRAFT');
  }

  expectNotSaved(body) {
    expect(this.payloadOf(body, 'updateCandidateProfile')).toBeNull();
    expect(body.errors?.length ?? 0).toBeGreaterThan(0);
  }

  expectSalaryNotNumeric(body) {
    expect(this.payloadOf(body, 'updateCandidateProfile')).toBeNull();
    expect(body.errors?.[0]?.message ?? '').toContain('Float cannot represent non numeric value');
  }

  expectForbidden(body) {
    expect(this.payloadOf(body, 'updateCandidateProfile')).toBeNull();
    expect(body.errors?.[0]?.message).toBe('login_not_authorized');
    expect(body.errors?.[0]?.extensions?.code).toBe('FORBIDDEN');
  }
}
