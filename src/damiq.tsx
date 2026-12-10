import { mount } from './bootstrap';
import { Damiq } from './pages/Damiq';

mount(<Damiq />, (t) => `DAMIQ · ${t.project.caseLabel} · Luis Borges`);
