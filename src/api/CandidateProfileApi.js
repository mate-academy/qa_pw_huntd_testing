import { expect } from '../common/helpers/pw';
import { BaseApi } from './BaseApi';
import { UPDATE_PROFILE_INFORMATION, LATEST_CANDIDATE_PROFILE, UPDATE_CANDIDATE_PROFILE, UPDATE_BIO, CREATE_WORK_PLACE, SEND_CANDIDATE_PROFILE_TO_REVIEW, DEACTIVATE_CANDIDATE_PROFILES } from './constants/queries/candidateProfileQueries';
import { UPDATE_CONTACTS } from './constants/queries/profileContactsQueries';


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

  async createWorkPlace(variables = {}) {
    return await this.step('Create workplace', async () => {
      return await this.graphql(CREATE_WORK_PLACE, variables);
    });
  }

  async updateContacts(variables = {}) {
    return await this.step('Update profile contacts', async () => {
      return await this.graphql(UPDATE_CONTACTS, variables);
    });
  }

  async latest() {
    return await this.step('Read latest candidate profile', async () => {
      return await this.graphql(LATEST_CANDIDATE_PROFILE);
    });
  }

  async sendToReview() {
    return await this.step('Send candidate profile to review', async () => {
      return await this.graphql(SEND_CANDIDATE_PROFILE_TO_REVIEW);
    });
  }

  async deactivate() {
    return await this.step('Deactivate candidate profile', async () => {
      return await this.graphql(DEACTIVATE_CANDIDATE_PROFILES);
    });
  }

  assertInformationSaved({ status, body }, { position }) {
    this.assertSucceeded(status, body);
    const profile = this.payloadOf(body, 'updateCandidateProfile');
    expect(profile.position).toBe(position);
    expect(profile.status).toBe('DRAFT');
  }

  assertMissing({ status, body }) {
    this.assertSucceeded(status, body);
    expect(this.payloadOf(body, 'latestCandidateProfile')).toBeNull();
  }

  assertOnReview({ status, body }) {
    this.assertSucceeded(status, body);
    const profile = this.payloadOf(body, 'sendCandidateProfileToReview')
      ?? this.payloadOf(body, 'latestCandidateProfile');
    expect(profile.status).toBe('ON_REVIEW');
  }

  assertInactive({ status, body }) {
    this.assertSucceeded(status, body);
    expect(this.payloadOf(body, 'latestCandidateProfile').status).toBe('INACTIVE');
  }

  assertDeactivated({ status, body }) {
    this.assertSucceeded(status, body);
    expect(this.payloadOf(body, 'deactivateCandidateProfiles')).toBe(true);
  }

  assertDraft({ status, body }, expected = {}) {
    this.assertSucceeded(status, body);
    const profile = this.payloadOf(body, 'latestCandidateProfile');
    expect(profile.status).toBe('DRAFT');

    for (const [key, value] of Object.entries(expected)) {
      expect(profile[key]).toEqual(value);
    }
  }

  assertBioSaved({ status, body }, { achievements, workExpectations }) {
    this.assertSucceeded(status, body);
    const profile = this.payloadOf(body, 'updateCandidateProfile');
    expect(profile.achievements).toBe(achievements);

    if (workExpectations !== undefined) {
      expect(profile.workExpectations).toBe(workExpectations);
    }

    expect(profile.status).toBe('DRAFT');
  }

  assertWorkPlaceSaved({ status, body }, { title, companyName }) {
    this.assertSucceeded(status, body);
    const place = this.payloadOf(body, 'createWorkPlace');
    expect(place.title).toBe(title);
    expect(place.companyName).toBe(companyName);
    expect(place.id).toEqual(expect.any(Number));
  }

  assertContactsSaved({ status, body }, { firstName, lastName, linkedinUrl }) {
    this.assertSucceeded(status, body);
    const user = this.payloadOf(body, 'updateProfileContacts');
    expect(user.firstName).toBe(firstName);
    expect(user.lastName).toBe(lastName);

    if (linkedinUrl !== undefined) {
      expect(user.linkedinUrl).toBe(linkedinUrl);
    }
  }

  assertNotInteger(body) {
    expect(this.payloadOf(body, 'updateCandidateProfile')).toBeNull();
    expect(body.errors?.[0]?.message ?? '').toContain('Int cannot represent non-integer value');
  }

  assertSaved({ status, body }, { salary }) {
    this.assertSucceeded(status, body);
    const profile = this.payloadOf(body, 'updateCandidateProfile');
    expect(profile.salary).toBe(salary);
    expect(profile.status).toBe('DRAFT');
  }

  assertNotSaved(body) {
    expect(this.payloadOf(body, 'updateCandidateProfile')).toBeNull();
    expect(body.errors?.length ?? 0).toBeGreaterThan(0);
  }

  assertSalaryNotNumeric(body) {
    expect(this.payloadOf(body, 'updateCandidateProfile')).toBeNull();
    expect(body.errors?.[0]?.message ?? '').toContain('Float cannot represent non numeric value');
  }

  assertForbidden(body) {
    expect(this.payloadOf(body, 'updateCandidateProfile')).toBeNull();
    expect(body.errors?.[0]?.message).toBe('login_not_authorized');
    expect(body.errors?.[0]?.extensions?.code).toBe('FORBIDDEN');
  }
}
