import { createBrowserRouter } from 'react-router';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { AssessmentIntroPage } from './pages/AssessmentIntroPage';
import { InstructionsPage } from './pages/InstructionsPage';
import { AssessmentPage } from './pages/AssessmentPage';
import { SubmissionPage } from './pages/SubmissionPage';
import { ReportPage } from './pages/ReportPage';
import { SchedulingPage } from './pages/SchedulingPage';
import { MicroLearningPage } from './pages/MicroLearningPage';
import { Layout } from './components/Layout';

export const router = createBrowserRouter([
  {
    path: '/',
    children: [
      {
        index: true,
        Component: LoginPage,
      },
      {
        // Layout wrapper for authenticated pages
        Component: Layout,
        children: [
          {
            path: 'dashboard',
            Component: DashboardPage,
          },
          {
            path: 'assessment',
            Component: AssessmentIntroPage,
          },
          {
            path: 'assessment/instructions',
            Component: InstructionsPage,
          },
          {
            path: 'assessment/take',
            Component: AssessmentPage,
          },
          {
            path: 'assessment/submit',
            Component: SubmissionPage,
          },
          {
            path: 'results',
            Component: ReportPage,
          },
          {
            path: 'scheduling',
            Component: SchedulingPage,
          },
          {
            path: 'micro-learning',
            Component: MicroLearningPage,
          },
        ],
      },
    ],
  },
]);
