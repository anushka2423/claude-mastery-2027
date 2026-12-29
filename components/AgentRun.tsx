'use client';
import { useRef, type ReactNode } from 'react';
import { Tick } from '@/components/Illustrations';
import PlayToggle from '@/components/PlayToggle';
import { useLoop } from '@/components/useLoop';

// One run, step by step. The status is what the orchestrator says while that step plays.
const STEPS = [
  [1500, 'Reading the task'],
  [1400, 'Splitting the task'],
  [2000, 'Running 3 agents'],
  [1100, '1 of 3 done'],
  [1100, '2 of 3 done'],
  [1700, 'Merging handoffs'],
  [4000, 'All agents done'],
] as const;
const TIMES = STEPS.map(([ms]) => ms);
const [TASK, SPLIT, WORK, FIRST_DONE, , MERGE, READY] = STEPS.keys();

const AGENTS = [
  {
    name: 'Research', job: 'Reads the sources', file: 'notes.md',
    icon: <><path className="faint" d="M11 13h22M11 20h15M11 27h9" /><g className="lens"><circle cx="26" cy="25" r="7" /><path d="M31.2 30.2l4.8 4.8" /></g></>,
  },
  {
    name: 'Build', job: 'Drafts the work', file: 'draft.md',
    icon: <>{[[10, 23], [23, 23], [16.5, 10]].map(([x, y]) => <rect key={x} className="block" x={x} y={y} width="11" height="11" rx="2.5" />)}</>,
  },
  {
    name: 'Review', job: 'Checks the output', file: 'review.md',
    icon: <><rect className="faint" x="10.5" y="8.5" width="23" height="27" rx="4" />{[18, 27].map((y) => <g key={y}><path className="check" pathLength="1" d={`M15.5 ${y}l2.2 2.2 3.8-4.4`} /><path d={`M25.5 ${y}h3.5`} /></g>)}</>,
  },
];

// Connecting lines. `on` lights them up; `flow` sends work along them.
function Wire({ kind, on, flow, children }: { kind: 'trunk' | 'split' | 'merge'; on: boolean; flow: boolean; children?: ReactNode }) {
  return (
    <div className={`wire ${kind}${on ? ' on' : ''}${flow ? ' flow' : ''}`}>
      {(kind === 'trunk' ? ['mid'] : ['left', 'mid', 'right']).map((side) => <i key={side} className={`packet ${side}`} />)}
      {children}
    </div>
  );
}

// The numbers down the side match the four topics in the lesson and never move.
export default function AgentRun() {
  const ref = useRef<HTMLDivElement>(null);
  const { step, playing, paused, toggle } = useLoop(ref, TIMES);
  return (
    <div ref={ref} className={`scene agents${playing ? '' : ' halted'}`}>
      <div className="win-bar"><i /><i /><i /><span>claude-code</span><PlayToggle paused={paused} onClick={toggle} /></div>
      <div className="win-body" role="img" aria-label="A multi-agent run in four numbered parts. 1: one task goes to an orchestrator agent. 2: research, build and review agents work in parallel. 3: their handoffs come together in order. 4: the merged result is a reusable workflow.">
        <i className="key">1</i>
        <div className="node task">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3.5L10 8l-5 4.5" /></svg>
          One task<i className={step === TASK ? 'caret typing' : 'caret'} />
        </div>
        <Wire kind="trunk" on={step >= TASK} flow={step === TASK} />
        <div className="node orch">
          <img className={step < READY ? 'spark thinking' : 'spark'} src="/assets/claude-spark.svg" alt="" />
          <b>Orchestrator agent</b><span key={step}>{STEPS[step][1]}</span>
        </div>
        <Wire kind="split" on={step >= SPLIT} flow={step === SPLIT} />
        <i className="key">2</i>
        <div className="lanes">
          {AGENTS.map(({ name, job, file, icon }, i) => (
            <div key={name} className={`lane${step < WORK ? '' : step < FIRST_DONE + i ? ' working' : ' done'}`}>
              <div className="lane-top">
                <svg className="glyph" viewBox="0 0 44 44" width="44" height="44">{icon}</svg>
                <Tick />
              </div>
              <b>{name}</b>
              <span>{job}</span>
              <div className="output"><code>{file}</code></div>
            </div>
          ))}
        </div>
        <i className="key">3</i>
        <Wire kind="merge" on={step >= MERGE} flow={step === MERGE}><span>handoffs</span></Wire>
        <i className="key">4</i>
        <div className={step === READY ? 'node result ready' : 'node result'}>
          <svg className="layers" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3L3 7.5l9 4.5 9-4.5L12 3Z" /><path d="M3 12l9 4.5 9-4.5" /><path d="M3 16.5L12 21l9-4.5" />
          </svg>
          <b>Merged result</b>
          <span className="chip">
            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M13.5 7A5.6 5.6 0 0 0 3.4 4.8M3 2.2v2.9h2.9M2.5 9a5.6 5.6 0 0 0 10.1 2.2M13 13.8v-2.9h-2.9" /></svg>
            Reusable workflow
          </span>
        </div>
      </div>
    </div>
  );
}
