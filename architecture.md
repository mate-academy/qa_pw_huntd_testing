# Устройство кода

Стрелка на схемах значит «зависит от»: модуль слева импортирует или создаёт модуль справа. Спека не знает селекторов и текста GraphQL. Она берёт фикстуру, фикстура собирает аккаунт или окно, окно вызывает page object, page object вызывает компонент. Запросы живут в `src/api`.

## Слои

```mermaid
flowchart LR
  spec["tests/**/*.spec.js"]
  fixtures["tests/_fixtures"]
  actions["src/ui/actions"]
  pages["src/ui/pages"]
  components["src/ui/components"]
  accounts["src/api/accounts"]
  api["src/api"]
  queries["src/api/constants/queries"]
  data["src/common/testData"]
  common["src/common/helpers, logger"]

  spec --> fixtures
  spec --> actions
  spec --> pages
  spec --> api
  fixtures --> accounts
  fixtures --> pages
  fixtures --> api
  actions --> pages
  actions --> data
  pages --> components
  pages --> data
  accounts --> api
  accounts --> data
  api --> queries
  api --> common
  pages --> common
  components --> common
```

`src/ui` не импортирует билдеры аккаунтов. `src/api` не импортирует страницы. Общие данные и логгер лежат в `src/common` и доступны обоим слоям.

## Фикстуры

Точка входа тестов — `tests/_fixtures/index.ts`. `mergeTests` склеивает пять наборов. Playwright создаёт фикстуру только если тест её запросил. Исключение — `reporting`: она с `auto: true` и запускается сама.

```mermaid
flowchart TD
  index["index.ts"]
  reporting["base/reporting.ts"]
  users["data/users.ts"]
  pagesFx["pages/pages.ts"]
  clients["api/apiClients.ts"]
  sessionFx["session/session.ts"]
  labels["labels.ts"]
  types["data/userTypes.ts"]
  session["session/UserSession.js"]
  factory["AccountFactory"]
  pageClass["классы страниц src/ui/pages"]
  apiClass["SignUpApi, SignInApi, CandidateProfileApi, RecruiterProfileApi"]

  index --> reporting
  index --> users
  index --> pagesFx
  index --> clients
  index --> sessionFx
  index --> labels
  users --> types
  users --> factory
  sessionFx --> types
  sessionFx --> session
  sessionFx --> users
  pagesFx --> pageClass
  clients --> apiClass
  reporting --> Logger
```

| Фикстура | Что отдаёт тесту | От чего зависит |
| --- | --- | --- |
| `reporting` | лог старта и конца, дерево Allure | `Logger`, `allureHelpers` |
| `users` | `newUser`, `registeredUser`, `accounts` | `UserBuilder`, `AccountFactory`, `userTypes` |
| `pages` | гостевые page object на встроенной `page` | классы из `src/ui/pages`, cookie нет |
| `apiClients` | клиенты на встроенном `request` | четыре API-класса, cookie сессии не видит |
| `session` | `session` и `sessions` | `accounts` из `users`, затем `browser.newContext({ storageState })` |
| `labels` | `LABEL`, `mark` | фикстурой не является, только реэкспорт |

`test.use({ users: ['candidate'] })` выбирает вид аккаунта. Без настройки создаётся один `registered`. Опция `candidateProfile` читается только для вида `candidate`.

`session.at(PageClass)` создаёт page object на вкладке с cookie. Гостевой тест page object из `session` не берёт: он приходит из `pages.ts`.

## API

Все клиенты наследуют `BaseApi`. Он держит `GraphqlClient`, шаг Allure и разбор ответа. Документы запросов лежат отдельно и не знают про классы.

```mermaid
flowchart TD
  factory["AccountFactory"]
  userBuilder["UserBuilder"]
  candidateBuilder["CandidateProfileBuilder"]
  recruiterBuilder["RecruiterProfileBuilder"]
  signUp["SignUpApi"]
  signIn["SignInApi"]
  candidateApi["CandidateProfileApi"]
  recruiterApi["RecruiterProfileApi"]
  chatApi["ChatApi"]
  base["BaseApi"]
  client["GraphqlClient"]
  storage["withStorage"]
  queries["constants/queries"]
  routes["constants/apiRoutes"]
  data["common/testData"]

  factory --> userBuilder
  factory --> signUp
  factory --> candidateBuilder
  factory --> recruiterBuilder
  candidateBuilder --> candidateApi
  candidateBuilder --> data
  recruiterBuilder --> recruiterApi
  recruiterBuilder --> data
  signUp --> base
  signIn --> base
  candidateApi --> base
  recruiterApi --> base
  chatApi --> base
  signUp --> queries
  signIn --> queries
  candidateApi --> queries
  recruiterApi --> queries
  chatApi --> queries
  base --> client
  base --> storage
  client --> routes
  client --> Logger
```

`AccountFactory`, `CandidateProfileBuilder` и `RecruiterProfileBuilder` лежат в `src/api/accounts`. Это сборка аккаунта запросами, не сценарий пользователя. `AccountFactory.create(kind)` регистрирует нового пользователя и дописывает только данные этого вида.

| Вид | Кто собирает | Что есть на аккаунте |
| --- | --- | --- |
| `registered` | `SignUpApi` | cookie `x-token`, профиль пустой |
| `candidate` | `CandidateProfileBuilder` | role, expectations, bio, experience, contacts, статус DRAFT |
| `candidateDraft` | тот же билдер, только bio | DRAFT |
| `recruiterDraft` | `RecruiterProfileBuilder`, только компания | DRAFT |
| `recruiter` | компания, контакты, `sendRecruiterProfileToReview` | ACTIVE |
| `candidateRecruiter` | сначала кандидат, затем рекрутер на том же объекте | кандидат DRAFT и рекрутер ACTIVE |

`CandidateProfileApi` и `RecruiterProfileApi` оба вызывают `updateProfileContacts` из `profileContactsQueries`: контакты общие для двух ролей.

`ChatApi` в фикстуру `apiClients` не входит. Тест открывает его через `ChatApi.withStorage`, как и остальные клиенты, когда нужны cookie уже открытого окна. `withStorage` поднимает свой API-контекст из `storageState`, потому что встроенный `request` этих cookie не видит.

## UI

Страница наследует `BasePage` и держит компоненты. Компонент наследует `BaseComponent`. Общие поля фильтра вынесены в `CandidateSearchForm`, чтобы их не копировать на трёх экранах.

```mermaid
flowchart TD
  basePage["BasePage"]
  baseComponent["BaseComponent"]

  list["CandidateListPage"]
  candidates["CandidatesPage"]
  developers["DevelopersPage"]
  preview["PreviewPage"]
  candidatePreview["CandidatePreviewPage"]
  recruiterPreview["RecruiterPreviewPage"]
  contacts["ContactsPage"]
  recruiterContacts["RecruiterContactsPage"]

  search["CandidateSearchForm"]
  perfect["PerfectCandidateForm"]
  select["SelectField"]
  connection["ConnectionRequestModal"]

  baseHeader["BaseHeader"]
  external["ExternalHeader"]
  authorized["AuthorizedHeader"]
  minimal["MinimalHeader"]
  internal["InternalHeader"]

  authForm["AuthForm"]
  signInForm["SignInForm"]
  signUpForm["SignUpForm"]

  list --> basePage
  candidates --> list
  developers --> list
  preview --> basePage
  candidatePreview --> preview
  recruiterPreview --> preview
  contacts --> basePage
  recruiterContacts --> contacts

  search --> baseComponent
  search --> select
  perfect --> search
  select --> baseComponent
  connection --> baseComponent

  baseHeader --> baseComponent
  external --> baseHeader
  authorized --> baseHeader
  minimal --> authorized
  internal --> authorized

  authForm --> baseComponent
  signInForm --> authForm
  signUpForm --> authForm
```

Остальные страницы (`SignInPage`, `JobsPage`, `ChatsPage`, шаги профиля кандидата и рекрутера, `HomePage`) наследуют `BasePage` напрямую и складывают в себя свою форму. Формы профиля (`CandidateProfileForm`, `JobExpectationsForm`, `ExperienceForm`, `BioForm`, `ContactsForm`, `CompanyDetailsForm`, `FeedbackForm`, `ReachOutForm`, `AddJobForm`) наследуют `BaseComponent`. Секции главной и `Footer` тоже.

`InternalHeader` и `MinimalHeader` получают меню двух ролей от `AuthorizedHeader`. Поэтому переключение Candidate / Recruiter доступно и на странице с полной шапкой, и на шаге мастера.

`src/ui/actions` — это сценарии из нескольких страниц: вход, регистрация, заполнение профиля целиком, выход. Экшен зависит от page object и от `src/common/testData`. Page object экшен не вызывает.

## Что от чего не зависит

Спека импортирует `test` из `_fixtures`, page object или экшен и иногда API-класс для проверки ответа. Строку GraphQL и CSS-селектор она не импортирует.

Гостевое окно и окно с cookie — разные объекты Playwright. `pages.ts` сидит на встроенной `page`. `session.ts` открывает свой контекст. Клиенты из `apiClients.ts` сидят на встроенном `request` и сессию браузера не видят.
