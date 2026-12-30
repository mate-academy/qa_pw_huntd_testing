import { BasePage } from "../BasePage";
import { JobListComponent } from "../../components/jobs/JobListComponent";
import { SignUpPromptModal } from "../../components/modal/SignUpPromptModal";

export class JobListPage extends BasePage {
  constructor(page, path, userId = 0) {
    super(page, userId);
    this._url = path;
    this.jobList = new JobListComponent(page, userId);
    this.signUpPrompt = new SignUpPromptModal(page, userId);
  }
}
