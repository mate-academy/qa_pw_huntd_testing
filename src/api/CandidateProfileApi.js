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

  expectInformationSaved({ status, body }, { position }) {
    this.expectSucceeded(status, body);
    expect(this.payloadOf(body, 'updateCandidateProfile').position).toBe(position);
  }

  expectNotInteger(body) {
    expect(this.payloadOf(body, 'updateCandidateProfile')).toBeNull();
    expect(body.errors?.[0]?.message ?? '').toContain('Int cannot represent non-integer value');
  }

  expectSaved({ status, body }, { salary }) {
    this.expectSucceeded(status, body);
    expect(this.payloadOf(body, 'updateCandidateProfile').salary).toBe(salary);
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
