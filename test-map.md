# Test map

135 UI tests in 21 files. Users needed as preconditions (`registered`, `candidate`, `candidateDraft`, `recruiter`, `recruiterDraft`) are created through the GraphQL API by the `users` fixture (`test.use({ users: [...] })`).

## Known failures (site bugs)

- `negativeRegistration.spec.js` › Password rules: 5 rejection cases (shorter than 8, longer than 20, no uppercase, no digit, no symbol). The site accepts these passwords.
- `bio.spec.js` › Blank achievements are rejected.
- `candidate/contacts/contacts.spec.js` › Blank names are rejected.
- `profileInformation.spec.js` › Blank position is rejected.
- `feedback.spec.js` › Sending feedback without a profile opens the candidate preview (the site shows 404).
- `completeProfileCandidate.spec.js`: job expectations with a monthly salary of 200 are not saved.

## Auth

`tests/ui/auth/signUp/`

- `successfulRegistration.spec.js`: registration opens `/choose-profile`.
- `negativeRegistration.spec.js`:
  - required errors for an empty form and for each empty or blank field;
  - invalid email formats, and emails the browser does not submit;
  - passwords do not match; the email is already taken;
  - password boundaries: 8 and 20 characters are accepted, 7 and 21 are rejected, plus the character-class rules.
- `formControls.spec.js`: the Sign in link; visibility toggles for the password and the repeated password.

`tests/ui/auth/signIn/`

- `successfulSignIn.spec.js`: sign in with email and password opens `/choose-profile`.
- `negativeSignIn.spec.js`: empty or blank fields, invalid email formats, a wrong password, an unknown email.
- `formControls.spec.js`: the Sign up link; the password visibility toggle.

`tests/ui/auth/signOut/`

- `signOut.spec.js`: sign out for each user kind (registered, candidate, draft candidate, recruiter, draft recruiter).

## Profile

`tests/ui/profile/`

- `twoSessions.spec.js`: two users in separate browser sessions choose different roles independently.
- `chooseProfile/chooseProfile.spec.js`: both roles are shown; choosing candidate or recruiter opens its first step.

### Candidate

`tests/ui/profile/candidate/`

- `completeProfileCandidate.spec.js` (smoke, `CandidateProfileFacade`): fill every step and check the final preview.
- `candidateStatus.spec.js`: opening the role page does not create a profile; saving the role, job expectations or bio shows Draft in the header (checked through the API too).
- `role/profileInformation.spec.js`:
  - the empty form; a guest is redirected to sign in;
  - required-field combinations for position, role and skills; a blank position;
  - skill limits: 4 is rejected, 5, 6 and 15 are accepted, 16 is rejected; saved values persist.
- `bio/bio.spec.js`: the empty form; achievements are required; saving continues to contacts; saved values persist; a guest is redirected.
- `contacts/contacts.spec.js`:
  - without a draft: required names, an invalid Linkedin link, saving, photo upload;
  - with a draft: the same checks on Activate profile, which sends the profile to review; avatar choice;
  - a guest is redirected.
- `feedback/feedback.spec.js`: the form; a draft stays a draft; activation shows In review; score and comment are sent; the preview opens; a guest is redirected.
- `preview/preview.spec.js`: a complete profile shows every section; one test for each missing section (expectations, workplace, role, bio, contacts); a guest is redirected.
- `preview/reviewStatus.spec.js`: status flow In review → Inactive (deactivation through the API) → In review again.

### Recruiter

`tests/ui/profile/recruiter/`

- `completeProfileRecruiter.spec.js` (smoke, `RecruiterProfileFacade`): company details → contacts → perfect candidate step.
- `companyDetails.spec.js`: the empty form; required role and company; blank values; saving keeps the Draft status; a guest is redirected.
- `contacts.spec.js`: required names, an invalid Linkedin link, continuing to the perfect candidate step, saved values persist, a guest is redirected.
- `preview.spec.js`: company only shows the role and the email; contacts replace the email with the name; an empty profile; a guest is redirected.
