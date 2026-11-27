import { mount } from './bootstrap';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { proteams } from './data/caseStudies';

mount(<CaseStudyPage study={proteams} />);
