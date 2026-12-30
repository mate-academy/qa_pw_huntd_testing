# Test coverage

Application under test: https://huntd.tech (Web3 job board).
Test cases were written in Asana (private project "Huntd application testing Project"). Every automated test has the case ID at the start of its title (for example `TC-AUTH-016: Sign in with valid credentials`), so a test can be matched to its case by the ID.

## Summary

|                                                             | Count                    |
| ----------------------------------------------------------- | ------------------------ |
| Automated tests in the suite (`npx playwright test --list`) | 277                      |
| Distinct case IDs in the tests                              | 183                      |
| Cases from Asana with an automated test                     | 176                      |
| Extra cases written by me (not in Asana)                    | 7                        |
| Asana cases without an automated test                       | 10 (see "Not automated") |

Several case IDs run more than one test (for example one test per social provider, per footer link or per job category), so there are more tests than case IDs.

## Coverage by area

| Area                                                | Case IDs                                              | Folder in `tests/`                           | User                       |
| --------------------------------------------------- | ----------------------------------------------------- | -------------------------------------------- | -------------------------- |
| Sign up                                             | TC-AUTH-001..010, 012, 014                            | `authentication/signUp`                      | not signed in              |
| Sign in                                             | TC-AUTH-016..031                                      | `authentication/signIn`                      | not signed in / registered |
| Forgot password                                     | TC-AUTH-032..038                                      | `authentication/forgotPassword`              | registered                 |
| Sign out                                            | TC-AUTH-SOUT-001..004                                 | `authentication/signOut`                     | candidate, recruiter       |
| Access control                                      | TC-ACC-NSU-001..003, TC-ACC-SU-001..003               | `authentication/accessControl`               | both                       |
| Header                                              | TC-HEAD-001..010                                      | `publicPages/header`                         | both                       |
| Footer                                              | TC-FOOT-001..009                                      | `publicPages/footer`                         | not signed in              |
| Home page                                           | TC-HOME-NSU-001..015, TC-HOME-SU-001                  | `publicPages/homePage*`                      | both                       |
| For companies                                       | TC-FCOMP-NSU-002                                      | `publicPages/forCompaniesPage`               | not signed in              |
| Pricing, About us, 404, Salaries, Top 100 companies | TC-PRICE, TC-ABOUT, TC-ERR, TC-SAL, TC-TOPC           | `publicPages/*`                              | not signed in              |
| Hire developer pages                                | TC-DEV-NSU-001..007                                   | `publicPages/hireDeveloperPages`             | not signed in              |
| Jobs list                                           | TC-JOBS-NSU-001..016, TC-JOBS-SU-001, TC-JOBS-RSU-001 | `jobs/*`                                     | all                        |
| Job details                                         | TC-JDET-NSU-001..003                                  | `jobs/jobDetails`                            | not signed in              |
| Company page                                        | TC-COMP-NSU-001..003                                  | `jobs/*`                                     | not signed in              |
| Candidates (not signed in)                          | TC-CAND-NSU-001..007                                  | `candidates/candidatesListNotSignedIn`       | not signed in              |
| Candidates (recruiter)                              | TC-CAND-RSU-001..006, 009..013                        | `candidates/candidatesListSignedInRecruiter` | recruiter                  |
| Candidates (candidate)                              | TC-CAND-SU-001                                        | `candidates/candidatesListSignedInCandidate` | candidate                  |
| Choose profile                                      | TC-CHOOSE-SU-001..008                                 | `profile/chooseProfile`                      | registered                 |
| Candidate profile                                   | TC-CPROF-SU-001..017                                  | `profile/candidateProfile`                   | candidate                  |
| Recruiter profile                                   | TC-RPROF-SU-001..010                                  | `profile/recruiterProfile`                   | recruiter                  |
| Account settings                                    | TC-SET-SU-001..008                                    | `profile/accountSettings`                    | candidate                  |
| Chats                                               | TC-CHAT-SU-001..002                                   | `profile/chats`                              | candidate                  |

### Extra cases (not in Asana)

- TC-SET-SU-004..008: change password (valid data and validation errors).
- TC-CPROF-SU-016: create and activate a full candidate profile.
- TC-CPROF-SU-017: edit a finished profile and check that the changes are saved.

## Not automated

| Case                                                            | Reason                                                                                                                |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| TC-AUTH-011: Sign up with 1-character password                  | Site bug: a 1-character password is accepted (see bugs)                                                               |
| TC-AUTH-013: Sign up with already registered email in uppercase | Site bug: a second account is created (see bugs)                                                                      |
| TC-AUTH-015: Email part before @ longer than 64 characters      | Site shows a raw technical error instead of "Wrong email". Decision pending (test with `test.fail` or leave as a bug) |
| TC-JOBS-SU-002: Apply for a job with "1-Click apply"            | Sends a real application to a real company                                                                            |
| TC-CAND-RSU-007: Selected filters are kept after page reload    | Unstable: the "technologies" search request of the site sometimes never finishes                                      |
| TC-CAND-RSU-008: Job experience filter options are displayed    | Low risk (simple display check), not needed now                                                                       |
| TC-FCOMP-NSU-001, 003, 004, 005                                 | Low risk (simple display and navigation checks), not needed now (only 002 is automated)                               |

## How the tests are built

- Page Object + components (`src/ui/pages`, `src/ui/components`), facades (`AuthFacade`, `ProfileFacade`), builder `UserBuilder` for test users, constants for texts and URLs.
- Fixtures create the user (`registeredUser`, `signedInCandidate`, `signedInRecruiter`, `activeCandidate`). Registration for preconditions goes through the site API (`src/api/UserApi.js`, GraphQL `signUp`); the sign up form itself is covered by the sign up tests.
- Allure hierarchy `parentSuite / suite / subSuite` comes from the folder structure.

## Run time: UI login vs API login

Same command (`npx playwright test --workers=3`), same machine.

| Preconditions            | Result                                  | Time    |
| ------------------------ | --------------------------------------- | ------- |
| Sign up through the form | 278 passed                              | 7.2 min |
| Sign up through the API  | 277 passed, 1 failed (flaky, see below) | 6.3 min |

Only one run of each was measured, and the time depends on how fast the site is that day (one run with the UI login took 26.5 min when the site was slow). The failed test in the API run was a known site redirect issue (TC-RPROF-SU-003, see bugs).

## Known flaky places (site side)

- Google Maps script sometimes does not load, so the location field in the candidate profile stays on "Loading...".
- The "technologies" search request sometimes hangs.
- After saving contacts, the recruiter wizard sometimes opens `/candidates` instead of `/profile/perfect-candidate`.
