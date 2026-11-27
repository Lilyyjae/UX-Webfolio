import { mount } from './bootstrap';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { delliAi } from './data/caseStudies';

mount(<CaseStudyPage study={delliAi} />);
