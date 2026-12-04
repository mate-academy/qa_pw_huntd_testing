export const SEND_RECRUITER_PROFILE_TO_REVIEW = `
  mutation sendRecruiterProfileToReview {
    sendRecruiterProfileToReview {
      id
      status
    }
  }
`;

export const UPDATE_RECRUITER_PROFILE = `
  mutation updateRecruiterProfile($position: String, $companyName: String) {
    updateRecruiterProfile(position: $position, companyName: $companyName) {
      id
      position
      companyName
      status
    }
  }
`;