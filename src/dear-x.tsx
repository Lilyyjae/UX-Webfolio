import { mount } from './bootstrap';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { dearX } from './data/caseStudies';

mount(<CaseStudyPage study={dearX} />);
