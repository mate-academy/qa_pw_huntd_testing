import { CandidateListPage } from './CandidateListPage';
import { InternalHeader } from '../../components/header/InternalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { PAGES } from '../../constants/pageRoutes';

export class CandidatesPage extends CandidateListPage {
  constructor(page, userId) {
    super(page, userId);

    this._url = PAGES.candidates;
    this.header = new InternalHeader(page, userId, HEADER_ROLE.candidate);
  }
}
