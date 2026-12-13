import React, { useMemo, useState } from 'react';
import {
  Atom,
  Check,
  ChevronDown,
  Circle,
  Code2,
  Gauge,
  Rocket,
  Sparkles,
  Trophy,
  WandSparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { STORAGE_KEYS } from '../../constants/appConstants';
import { getStoredData, setStoredData } from '../../utils/storage';
import './ReactRoadmap.css';

const MODULES = [
  {
    id: 'fundamentals',
    number: '01',
    title: 'React Fundamentals',
    eyebrow: 'PE-I & PE-II',
    icon: Atom,
    description: 'Build the core web and React skills needed for component-based applications.',
    topics: [
      { id: 'html', title: 'HTML' },
      { id: 'css', title: 'CSS' },
      { id: 'javascript', title: 'JavaScript' },
      { id: 'dom', title: 'DOM Manipulation' },
      { id: 'react', title: 'React' },
      { id: 'router', title: 'React Router' },
      { id: 'layout', title: 'Navigation Layout and Page Structure' },
      { id: 'context', title: 'Context API' },
      { id: 'forms', title: 'Form Handling in React' },
    ],
  },
  {
    id: 'interactive-ui',
    number: '02',
    title: 'Interactive UI Development',
    eyebrow: 'Components & Patterns',
    icon: WandSparkles,
    description: 'Create polished interactions and reusable interface patterns.',
    topics: [
      { id: 'modals', title: 'Modal Components' },
      { id: 'tabs', title: 'Tabs' },
      { id: 'dropdowns', title: 'Dropdowns' },
      { id: 'toasts', title: 'Toast Notifications' },
      { id: 'search', title: 'Search Patterns' },
      { id: 'filter-sort', title: 'Filter and Sort Patterns' },
      { id: 'registration-form', title: 'Registration Form with Validation', miniProject: 'Registration Form Mini Project' },
    ],
  },
  {
    id: 'api-advanced',
    number: '03',
    title: 'API Integration and Advanced React',
    eyebrow: 'Data & Workflows',
    icon: Code2,
    description: 'Connect React applications to APIs and handle real-world data states.',
    topics: [
      { id: 'rest-api', title: 'Consuming REST APIs using Fetch/Axios' },
      { id: 'loading', title: 'Loading States' },
      { id: 'retry', title: 'Retry Mechanisms' },
      { id: 'errors', title: 'Error Handling' },
      { id: 'pagination', title: 'Pagination' },
      { id: 'infinite-scroll', title: 'Infinite Scroll' },
      { id: 'debounce', title: 'Debouncing' },
      { id: 'crud', title: 'CRUD Application Workflows' },
      { id: 'third-party', title: 'Working with Third-Party APIs' },
      { id: 'movie-project', title: 'Movie Search App or GitHub Profile Viewer', miniProject: 'API Integration Mini Project' },
    ],
  },
  {
    id: 'testing-performance',
    number: '04',
    title: 'Testing and Performance Optimization',
    eyebrow: 'Quality & Speed',
    icon: Gauge,
    description: 'Improve reliability, maintainability, and rendering performance.',
    topics: [
      { id: 'jest-rtl', title: 'Testing Basics with Jest and React Testing Library' },
      { id: 'unit', title: 'Unit Testing' },
      { id: 'integration', title: 'Integration Testing' },
      { id: 'ui-testing', title: 'UI Testing' },
      { id: 'memoization', title: 'Memoization' },
      { id: 'lazy-loading', title: 'Lazy Loading' },
      { id: 'code-split', title: 'Code Splitting' },
      { id: 'rerenders', title: 'Understanding Component Re-renders' },
      { id: 'best-practices', title: 'Production-Ready React Best Practices' },
      { id: 'dashboard-project', title: 'Tested Dashboard Component Set', miniProject: 'Testing Mini Project' },
    ],
  },
  {
    id: 'deployment-capstone',
    number: '05',
    title: 'Deployment and Final Capstone',
    eyebrow: 'Ship & Polish',
    icon: Rocket,
    description: 'Prepare, review, deploy, and present a production-ready React application.',
    topics: [
      { id: 'build-deploy', title: 'Build and Deployment Workflow' },
      { id: 'env', title: 'Environment Variables' },
      { id: 'production', title: 'Production Configuration' },
      { id: 'vercel-netlify', title: 'Deployment using Vercel/Netlify' },
      { id: 'capstone-plan', title: 'Final Capstone Project Planning and Execution', miniProject: 'Final Capstone Project' },
      { id: 'code-review', title: 'Code Review' },
      { id: 'debugging', title: 'Debugging' },
      { id: 'polishing', title: 'Final Polishing' },
    ],
  },
];

const RoadmapProgress = ({ completed, total, label }) => {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return (
    <div className="roadmap-progress" aria-label={`${label}: ${percentage}% complete`}>
      <div className="roadmap-progress__meta">
        <span>{completed} of {total} completed</span>
        <strong>{percentage}%</strong>
      </div>
      <div className="roadmap-progress__track">
        <div className="roadmap-progress__fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
};

const ReactRoadmap = () => {
  const { user } = useAuth();
  const storageOwner = user?.id || 'guest';
  const progressKey = `${STORAGE_KEYS.REACT_ROADMAP_PROGRESS}_${storageOwner}`;
  const [completedIds, setCompletedIds] = useState(() => {
    const saved = getStoredData(progressKey, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [openModules, setOpenModules] = useState(() => new Set(['fundamentals']));

  const totalTopics = useMemo(
    () => MODULES.reduce((sum, module) => sum + module.topics.length, 0),
    []
  );

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);
  const overallCompleted = completedIds.filter((id) =>
    MODULES.some((module) => module.topics.some((topic) => topic.id === id))
  ).length;
  const overallPercentage = totalTopics === 0
    ? 0
    : Math.round((overallCompleted / totalTopics) * 100);

  const toggleTopic = (topicId) => {
    setCompletedIds((current) => {
      const next = current.includes(topicId)
        ? current.filter((id) => id !== topicId)
        : [...current, topicId];
      setStoredData(progressKey, next);
      return next;
    });
  };

  const toggleModule = (moduleId) => {
    setOpenModules((current) => {
      const next = new Set(current);
      if (next.has(moduleId)) next.delete(moduleId);
      else next.add(moduleId);
      return next;
    });
  };

  return (
    <div className="roadmap-page">
      <div className="roadmap-shell">
        <header className="roadmap-hero">
          <div className="roadmap-hero__copy">
            <span className="roadmap-kicker"><Sparkles size={14} /> Learning journey</span>
            <h1>React Development Roadmap</h1>
            <p>
              Move from web fundamentals to production-ready React applications with clear phases,
              hands-on mini projects, and measurable progress.
            </p>
          </div>

          <div className="roadmap-overview">
            <div className="roadmap-overview__top">
              <div className="roadmap-overview__icon"><Trophy size={22} /></div>
              <div>
                <span>Overall course progress</span>
                <strong>{overallCompleted} of {totalTopics} topics</strong>
              </div>
              <b>{overallPercentage}%</b>
            </div>
            <div className="roadmap-overview__track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={overallPercentage}>
              <div style={{ width: `${overallPercentage}%` }} />
            </div>
          </div>
        </header>

        <div className="roadmap-list">
          {MODULES.map((module) => {
            const isOpen = openModules.has(module.id);
            const completedInModule = module.topics.filter((topic) => completedSet.has(topic.id)).length;
            const modulePercentage = module.topics.length === 0
              ? 0
              : Math.round((completedInModule / module.topics.length) * 100);
            const Icon = module.icon;
            const miniProject = module.topics.find((topic) => topic.miniProject);

            return (
              <article className={`roadmap-module ${isOpen ? 'roadmap-module--open' : ''}`} key={module.id}>
                <button
                  type="button"
                  className="roadmap-module__header"
                  onClick={() => toggleModule(module.id)}
                  aria-expanded={isOpen}
                >
                  <span className="roadmap-module__number">{module.number}</span>
                  <span className="roadmap-module__icon"><Icon size={20} /></span>
                  <span className="roadmap-module__heading">
                    <span>{module.eyebrow}</span>
                    <h2>{module.title}</h2>
                  </span>
                  <span className="roadmap-module__summary">
                    <strong>{modulePercentage}%</strong>
                    <small>{completedInModule}/{module.topics.length} complete</small>
                  </span>
                  <ChevronDown className="roadmap-module__chevron" size={20} />
                </button>

                {isOpen && (
                  <div className="roadmap-module__body">
                    <p className="roadmap-module__description">{module.description}</p>
                    <RoadmapProgress
                      completed={completedInModule}
                      total={module.topics.length}
                      label={module.title}
                    />

                    {miniProject && (
                      <div className="roadmap-project">
                        <span className="roadmap-project__icon"><Trophy size={17} /></span>
                        <div>
                          <span>Mini project</span>
                          <strong>{miniProject.miniProject}</strong>
                        </div>
                      </div>
                    )}

                    <div className="roadmap-topics">
                      {module.topics.map((topic) => {
                        const completed = completedSet.has(topic.id);
                        return (
                          <label
                            className={`roadmap-topic ${completed ? 'roadmap-topic--completed' : ''} ${topic.miniProject ? 'roadmap-topic--project' : ''}`}
                            key={topic.id}
                          >
                            <input
                              type="checkbox"
                              checked={completed}
                              onChange={() => toggleTopic(topic.id)}
                            />
                            <span className="roadmap-topic__check" aria-hidden="true">
                              {completed ? <Check size={14} /> : <Circle size={14} />}
                            </span>
                            <span className="roadmap-topic__title">
                              {topic.title}
                              {topic.miniProject && <small>Mini project</small>}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ReactRoadmap;
