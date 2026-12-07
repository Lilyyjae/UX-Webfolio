import { mount } from './bootstrap';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { pocketPod } from './data/caseStudies';

mount(<CaseStudyPage study={pocketPod} />);
