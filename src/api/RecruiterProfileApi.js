import { expect } from '../common/helpers/pw';
import { BaseApi } from './BaseApi';
import { SEND_RECRUITER_PROFILE_TO_REVIEW, UPDATE_RECRUITER_PROFILE } from './constants/queries/recruiterProfileQueries';
import { assertProfileContactsSaved, updateProfileContacts } from './profileContacts';

export class RecruiterProfileApi extends BaseApi {
  async update(variables = {}) {
    return await this.step('Update recruiter profile', async () => {
      return await this.graphql(UPDATE_RECRUITER_PROFILE, variables);
    });
  }

  async updateContacts(variables = {}) {
    return updateProfileContacts(this, variables);
  }

  async sendToReview() {
    return await this.step('Send recruiter profile to review', async () => {
      return await this.graphql(SEND_RECRUITER_PROFILE_TO_REVIEW);
    });
  }

  assertActive({ status, body }) {
    this.assertSucceeded(status, body);
    expect(this.payloadOf(body, 'sendRecruiterProfileToReview').status).toBe('ACTIVE');
  }

  assertContactsSaved(result, expected) {
    assertProfileContactsSaved(this, result, expected);
  }

  assertSaved({ status, body }, { position, companyName }) {
    this.assertSucceeded(status, body);
    const profile = this.payloadOf(body, 'updateRecruiterProfile');
    expect(profile.position).toBe(position);
    expect(profile.companyName).toBe(companyName);
    expect(profile.status).toBe('DRAFT');
  }

  assertRejected(body, validation) {
    super.assertRejected(body, 'updateRecruiterProfile', validation);
  }

  assertNotString(body) {
    expect(this.payloadOf(body, 'updateRecruiterProfile')).toBeNull();
    expect(body.errors?.[0]?.message ?? '').toContain('String cannot represent a non string value');
  }

  assertForbidden(body) {
    super.assertForbidden(body, 'updateRecruiterProfile');
  }
}
