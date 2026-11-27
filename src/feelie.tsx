import { mount } from './bootstrap';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { feelie } from './data/caseStudies';

mount(<CaseStudyPage study={feelie} />);
