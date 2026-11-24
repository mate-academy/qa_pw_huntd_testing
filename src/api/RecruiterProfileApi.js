import { expect } from '../common/helpers/pw';
import { BaseApi } from './BaseApi';

const UPDATE_RECRUITER_PROFILE = `
  mutation updateRecruiterProfile($position: String, $companyName: String) {
    updateRecruiterProfile(position: $position, companyName: $companyName) {
      id
      position
      companyName
      status
    }
  }
`;

export class RecruiterProfileApi extends BaseApi {
  async update(variables = {}) {
    return await this.step('Update recruiter profile', async () => {
      return await this.graphql(UPDATE_RECRUITER_PROFILE, variables);
    });
  }

  expectSaved({ status, body }, { position, companyName }) {
    this.expectSucceeded(status, body);
    const profile = this.payloadOf(body, 'updateRecruiterProfile');
    expect(profile.position).toBe(position);
    expect(profile.companyName).toBe(companyName);
    expect(profile.status).toBe('DRAFT');
  }

  expectRejected(body, validation) {
    super.expectRejected(body, 'updateRecruiterProfile', validation);
  }

  expectNotString(body) {
    expect(this.payloadOf(body, 'updateRecruiterProfile')).toBeNull();
    expect(body.errors?.[0]?.message ?? '').toContain('String cannot represent a non string value');
  }

  expectForbidden(body) {
    expect(this.payloadOf(body, 'updateRecruiterProfile')).toBeNull();
    expect(body.errors?.[0]?.message).toBe('login_not_authorized');
    expect(body.errors?.[0]?.extensions?.code).toBe('FORBIDDEN');
  }
}
