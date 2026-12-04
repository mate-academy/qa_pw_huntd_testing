export const UPDATE_CONTACTS = `
  mutation updateProfileContacts(
    $firstName: String
    $lastName: String
    $linkedinUrl: String
    $behanceUrl: String
    $githubUrl: String
  ) {
    updateProfileContacts(
      firstName: $firstName
      lastName: $lastName
      linkedinUrl: $linkedinUrl
      behanceUrl: $behanceUrl
      githubUrl: $githubUrl
    ) {
      id
      firstName
      lastName
      linkedinUrl
    }
  }
`;
