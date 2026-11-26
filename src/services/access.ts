import type { NavView } from '../context/AppContext';
import type { UserRole } from '../types';

const LEARNER_VIEWS: NavView[] = [
  'dashboard', 'academy', 'arena', 'games', 'placement', 'interview',
  'projects', 'career', 'certificates', 'community', 'public-verify',
];
const RECRUITER_VIEWS: NavView[] = ['recruiter', 'placement', 'certificates', 'community', 'public-verify'];
const ADMIN_VIEWS: NavView[] = [...LEARNER_VIEWS, 'recruiter', 'admin'];

/** Which screens each role may open. Anything else is redirected to the role's landing page. */
export const ROLE_VIEWS: Record<UserRole, NavView[]> = {
  student: LEARNER_VIEWS,
  instructor: LEARNER_VIEWS,
  mentor: LEARNER_VIEWS,
  recruiter: RECRUITER_VIEWS,
  admin: ADMIN_VIEWS,
};

export const canAccess = (role: UserRole, view: NavView): boolean => ROLE_VIEWS[role].includes(view);

export const landingView = (role: UserRole): NavView =>
  role === 'admin' ? 'admin' : role === 'recruiter' ? 'recruiter' : 'dashboard';
