import { useState } from 'react';
import { DIGNITY_STAGES, type DignityStageKey } from '../data/portfolioData';

type VmsTabKey = 'register' | 'workflow' | 'arch';

export function ExperienceSection() {
  const [dignityStage, setDignityStage] = useState<DignityStageKey>('ui');
  const [vmsTab, setVmsTab] = useState<VmsTabKey>('register');
  const [visitorName, setVisitorName] = useState('Aarav Mehta');
  const [visitorHost, setVisitorHost] = useState('Engineering Review · Floor 4');
  const [pass, setPass] = useState<{
    name: string;
    host: string;
    checkedIn: boolean;
    timestamp: string;
  }>({
    name: 'Aarav Mehta',
    host: 'Engineering Review · Floor 4',
    checkedIn: false,
    timestamp: '',
  });

  const activeDignity =
    DIGNITY_STAGES.find((s) => s.key === dignityStage) ?? DIGNITY_STAGES[0];

  const handleCheckIn = () => {
    const cleanName = visitorName.trim() || 'Guest Visitor';
    const cleanHost = visitorHost.trim() || 'Reception';
    const now = new Date();
    const formatted = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setPass({
      name: cleanName,
      host: cleanHost,
      checkedIn: true,
      timestamp: formatted,
    });
  };

  const handleResetPass = () => {
    setPass({
      name: visitorName.trim() || 'Guest Visitor',
      host: visitorHost.trim() || 'Reception',
      checkedIn: false,
      timestamp: '',
    });
  };

  return (
    <section
      id="experience"
      className="border-b border-dark-outline-variant py-16 lg:py-section"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-12 px-4 sm:px-6 lg:gap-16 lg:px-gutter-lg">
        <div className="flex flex-col gap-3">
          <span className="font-label text-label-sm uppercase text-dark-secondary">
            03 — The Engineering Foundation
          </span>
          <h2 className="font-display text-display-lg text-dark-on-surface-bright">
            PROFESSIONAL EXPERIENCE.
          </h2>
        </div>

        {/* Case Study 1: Dignity of Noble */}
        <article className="grid grid-cols-1 items-start gap-8 rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-5 sm:p-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-label text-label-sm uppercase text-dark-secondary">
                April 2025 – September 2025
              </span>
              <span className="font-label text-label-sm uppercase text-dark-on-surface">
                Flutter
              </span>
            </div>
            <div>
              <h3 className="font-display text-headline-lg text-dark-on-surface-bright">
                DIGNITY OF NOBLE
              </h3>
              <p className="font-title text-title-lg text-dark-secondary">
                Flutter Developer Intern
              </p>
            </div>
            <p className="font-body text-body-md text-pretty text-dark-on-surface">
              Worked on the end-to-end development and maintenance of a Flutter
              application, translating requirements into functional application
              modules.
            </p>
            <ul className="flex flex-col gap-2.5 border-t border-dark-outline-variant pt-4 font-body text-body-md text-dark-on-surface-variant">
              <li className="flex items-start gap-2">
                <span className="font-label text-dark-secondary">—</span>
                <span>Owned end-to-end development and maintenance.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-label text-dark-secondary">—</span>
                <span>Developed scalable Flutter modules.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-label text-dark-secondary">—</span>
                <span>Integrated REST APIs.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-label text-dark-secondary">—</span>
                <span>Performed debugging, testing and quality assurance.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-label text-dark-secondary">—</span>
                <span>
                  Collaborated with stakeholders to translate business requirements
                  into technical solutions.
                </span>
              </li>
            </ul>
          </div>

          {/* Interactive Application Architecture */}
          <div className="flex flex-col gap-6 rounded-md border border-dark-outline-variant bg-dark-surface p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                Illustrative Application Architecture
              </span>
              <span className="font-label text-label-sm uppercase text-dark-secondary">
                Click Stage to Inspect
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {DIGNITY_STAGES.map((stage) => {
                const isSelected = stage.key === dignityStage;
                return (
                  <button
                    key={stage.key}
                    type="button"
                    onClick={() => setDignityStage(stage.key)}
                    aria-pressed={isSelected}
                    className={`flex cursor-pointer flex-col gap-1 rounded-sm border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-secondary ${
                      isSelected
                        ? 'border-dark-secondary bg-dark-surface-container'
                        : 'border-dark-outline-variant bg-dark-surface-container-low hover:border-dark-outline'
                    }`}
                  >
                    <span
                      className={`font-label text-label-sm ${
                        isSelected
                          ? 'text-dark-secondary'
                          : 'text-dark-on-surface-variant'
                      }`}
                    >
                      {stage.num}
                    </span>
                    <span className="font-label text-label-sm uppercase text-dark-on-surface-bright">
                      {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col items-start justify-between gap-6 rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-5 sm:flex-row sm:items-center">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-dark-secondary">
                  {activeDignity.tag}
                </span>
                <p className="font-body text-body-md text-dark-on-surface">
                  {activeDignity.text}
                </p>
              </div>

              {/* Illustrative Mobile Wireframe reacting to stage */}
              <div
                className="flex w-36 shrink-0 flex-col gap-2 rounded-md border border-dark-outline bg-dark-surface p-3"
                aria-label="Illustrative mobile architecture preview"
              >
                <div className="mx-auto h-1 w-10 rounded-full bg-dark-outline" />
                <div
                  className={`h-3 w-20 rounded-sm transition-colors ${
                    dignityStage === 'ui'
                      ? 'bg-dark-secondary'
                      : 'bg-dark-secondary/35'
                  }`}
                />
                <div
                  className={`h-10 w-full rounded-sm border transition-colors ${
                    dignityStage === 'modules'
                      ? 'border-dark-secondary bg-dark-secondary/20'
                      : 'border-dark-outline-variant bg-dark-surface-container'
                  }`}
                />
                <div
                  className={`h-10 w-full rounded-sm border transition-colors ${
                    dignityStage === 'apis'
                      ? 'border-dark-tertiary bg-dark-tertiary/20'
                      : 'border-dark-outline-variant bg-dark-surface-container'
                  }`}
                />
                <div
                  className={`h-5 w-full rounded-sm transition-colors ${
                    dignityStage === 'backend'
                      ? 'bg-dark-primary'
                      : 'bg-dark-secondary'
                  }`}
                />
              </div>
            </div>
          </div>
        </article>

        {/* Case Study 2: CodeClouds IT Solutions */}
        <article className="grid grid-cols-1 items-start gap-8 rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-5 sm:p-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-label text-label-sm uppercase text-dark-primary">
                August 2024 – February 2025
              </span>
              <span className="font-label text-label-sm uppercase text-dark-tertiary">
                Performance Extension
              </span>
            </div>
            <div>
              <h3 className="font-display text-headline-lg text-dark-on-surface-bright">
                CODECLOUDS IT SOLUTIONS
              </h3>
              <p className="font-title text-title-lg text-dark-primary">
                Application Development Intern
              </p>
            </div>
            <p className="font-body text-body-md text-pretty text-dark-on-surface">
              Worked across application development, interface design and
              architectural implementation within cross-functional Agile teams.
            </p>
            <ul className="flex flex-col gap-2.5 border-t border-dark-outline-variant pt-4 font-body text-body-md text-dark-on-surface-variant">
              <li className="flex items-start gap-2">
                <span className="font-label text-dark-primary">—</span>
                <span>Received a performance-based internship extension.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-label text-dark-primary">—</span>
                <span>Collaborated using Scrum and Kanban.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-label text-dark-primary">—</span>
                <span>
                  Spearheaded UI/UX design and implementation of an in-house
                  Visitor Management System.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-label text-dark-primary">—</span>
                <span>Applied clean architecture principles.</span>
              </li>
            </ul>
          </div>

          {/* Interactive Visitor Management System Prototype */}
          <div className="flex flex-col gap-5 rounded-md border border-dark-outline-variant bg-dark-surface p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-col gap-4 border-b border-dark-outline-variant pb-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                Interactive Prototype · Visitor Management System
              </span>
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Visitor Management System views"
              >
                {(
                  [
                    { key: 'register', label: 'Registration' },
                    { key: 'workflow', label: 'Workflow' },
                    { key: 'arch', label: 'Clean Arch' },
                  ] as const
                ).map((tab) => {
                  const isActive = vmsTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setVmsTab(tab.key)}
                      className={`cursor-pointer rounded-sm px-3 py-1.5 font-label text-label-sm uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary ${
                        isActive
                          ? 'bg-dark-primary text-dark-on-primary'
                          : 'border border-dark-outline bg-dark-surface-container text-dark-on-surface-variant hover:border-dark-primary hover:text-dark-on-surface-bright'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {vmsTab === 'register' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-3 rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-4">
                  <span className="font-label text-label-sm uppercase text-dark-primary">
                    Visitor Check-In Simulation
                  </span>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-dark-on-surface-variant">
                      Visitor Name
                    </span>
                    <input
                      type="text"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      className="rounded-sm border border-dark-outline bg-dark-surface px-3 py-2 text-body-md text-dark-on-surface-bright outline-none transition-colors focus:border-dark-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-dark-on-surface-variant">
                      Purpose / Host
                    </span>
                    <input
                      type="text"
                      value={visitorHost}
                      onChange={(e) => setVisitorHost(e.target.value)}
                      className="rounded-sm border border-dark-outline bg-dark-surface px-3 py-2 text-body-md text-dark-on-surface-bright outline-none transition-colors focus:border-dark-primary"
                    />
                  </label>
                  <div className="mt-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCheckIn}
                      className="flex-1 cursor-pointer rounded-sm bg-dark-primary px-4 py-2 font-label text-label-sm uppercase text-dark-on-primary transition-opacity hover:opacity-90 whitespace-nowrap"
                    >
                      Simulate Check-In
                    </button>
                    {pass.checkedIn && (
                      <button
                        type="button"
                        onClick={handleResetPass}
                        className="cursor-pointer rounded-sm border border-dark-outline px-3 py-2 font-label text-label-sm uppercase text-dark-on-surface-variant transition-colors hover:border-dark-on-surface hover:text-dark-on-surface-bright whitespace-nowrap"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-sm border border-dark-outline-variant bg-dark-surface-container p-4">
                  <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                    Generated Pass State
                  </span>
                  <div className="my-auto flex flex-col gap-2 py-4">
                    <div className="font-title text-title-lg text-dark-on-surface-bright">
                      {pass.name}
                    </div>
                    <div className="font-body text-body-md text-dark-on-surface-variant">
                      {pass.host}
                    </div>
                    <div
                      className={`mt-1 font-label text-label-sm uppercase ${
                        pass.checkedIn ? 'text-dark-primary' : 'text-dark-tertiary'
                      }`}
                    >
                      {pass.checkedIn
                        ? `Checked In · Pass Active · ${pass.timestamp}`
                        : 'Ready for Check-In'}
                    </div>
                  </div>
                  <span className="font-label text-label-sm text-dark-on-surface-variant">
                    Illustrative UI/UX flow demonstration
                  </span>
                </div>
              </div>
            )}

            {vmsTab === 'workflow' && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex flex-col gap-2 rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-4">
                  <span className="font-label text-label-sm text-dark-primary">
                    01 · ENTRY
                  </span>
                  <p className="font-body text-body-md text-dark-on-surface">
                    Digital visitor registration &amp; host selection.
                  </p>
                </div>
                <div className="flex flex-col gap-2 rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-4">
                  <span className="font-label text-label-sm text-dark-primary">
                    02 · VERIFICATION
                  </span>
                  <p className="font-body text-body-md text-dark-on-surface">
                    Host notification &amp; entry approval state.
                  </p>
                </div>
                <div className="flex flex-col gap-2 rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-4">
                  <span className="font-label text-label-sm text-dark-primary">
                    03 · LOGGING
                  </span>
                  <p className="font-body text-body-md text-dark-on-surface">
                    Check-out timestamp &amp; structured audit log.
                  </p>
                </div>
              </div>
            )}

            {vmsTab === 'arch' && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex flex-col gap-2 rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-4">
                  <span className="font-label text-label-sm text-dark-secondary">
                    PRESENTATION
                  </span>
                  <p className="font-body text-body-md text-dark-on-surface">
                    Modular UI components decoupled from business logic.
                  </p>
                </div>
                <div className="flex flex-col gap-2 rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-4">
                  <span className="font-label text-label-sm text-dark-secondary">
                    DOMAIN
                  </span>
                  <p className="font-body text-body-md text-dark-on-surface">
                    Pure visitor entities and validation use-cases.
                  </p>
                </div>
                <div className="flex flex-col gap-2 rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-4">
                  <span className="font-label text-label-sm text-dark-secondary">
                    DATA
                  </span>
                  <p className="font-body text-body-md text-dark-on-surface">
                    Repository abstractions delivered via Scrum/Kanban sprints.
                  </p>
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
