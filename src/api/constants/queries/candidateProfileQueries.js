export const UPDATE_PROFILE_INFORMATION = `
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

export const LATEST_CANDIDATE_PROFILE = `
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

export const UPDATE_CANDIDATE_PROFILE = `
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

export const CREATE_WORK_PLACE = `
  mutation createWorkPlace(
    $candidateProfileId: Int!
    $companyName: String!
    $title: String!
    $description: String
    $startDate: String!
    $endDate: String
  ) {
    createWorkPlace(
      candidateProfileId: $candidateProfileId
      companyName: $companyName
      title: $title
      description: $description
      startDate: $startDate
      endDate: $endDate
    ) {
      id
      title
      companyName
      description
      startDate
      endDate
    }
  }
`;

export const SEND_CANDIDATE_PROFILE_TO_REVIEW = `
  mutation sendCandidateProfileToReview {
    sendCandidateProfileToReview {
      id
      status
    }
  }
`;

export const DEACTIVATE_CANDIDATE_PROFILES = `
  mutation deactivateCandidateProfiles {
    deactivateCandidateProfiles
  }
`;

export const UPDATE_BIO = `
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