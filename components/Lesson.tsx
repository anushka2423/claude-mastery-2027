'use client';
import { useRef, type ComponentType } from 'react';
import AgentRun from '@/components/AgentRun';
import IncludedIcon from '@/components/IncludedIcon';
import Certificate from '@/components/Certificate';
import { LearningPath, Tick } from '@/components/Illustrations';
import PlayToggle from '@/components/PlayToggle';
import { useLoop } from '@/components/useLoop';
import type { LESSONS } from '@/lib/content';

const SCENES: ComponentType<{ step: number }>[] = [AgentRun, LearningPath, Certificate];
const PATH_TIMES = [2800, 2800, 2800, 4000]; // ms per stage; the finished path stays a little longer

type Props = { lesson: (typeof LESSONS)[number]; index: number; total: number };

export default function Lesson({ lesson: l, index, total }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const Scene = SCENES[index];
  const linked = Scene === LearningPath; // the topics follow the picture and can steer it
  const numbered = Scene !== Certificate; // these pictures carry the same 1-4 as the topics
  const { step, run, playing, paused, toggle, jump } = useLoop(stage, PATH_TIMES, linked);

  return (
    <section id={l.id} className={`lesson lesson-${index + 1}`}>
      <div className="wrap">
        <div className="lesson-head">
          <div className="label">Live lesson {index + 1} of {total} · {l.day} · {l.time} · 45 min</div>
          <h2>{l.title.slice(0, -l.accent.length)}<span>{l.accent}</span></h2>
          <p className="why">{l.summary}</p>
        </div>
        <div className="stage" ref={stage}><Scene step={step} /></div>
        <div className="lesson-topics">
          <div className="topics-top">
            <h3 className="caps">What you&apos;ll learn</h3>
            {linked && <PlayToggle paused={paused} onClick={toggle} />}
          </div>
          <ol className={linked && !playing ? 'topics halted' : 'topics'}>
            {l.topics.map(([name, outcome], i) => {
              const passed = linked && i < step;
              const topic = <><i className="key">{numbered && !passed ? i + 1 : <Tick />}</i><span><b>{name}</b>{outcome}</span></>;
              if (!linked) return <li key={name}>{topic}</li>;
              return (
                <li key={name} className={passed ? 'passed' : step === i ? 'active' : undefined}>
                  <button
                    type="button"
                    aria-pressed={step === i}
                    onClick={(e) => {
                      jump(i);
                      if (e.detail) e.currentTarget.blur(); // a mouse click should not leave the keyboard highlight behind
                    }}
                  >
                    {topic}
                  </button>
                  {i < l.topics.length - 1 && <i key={run} className="rail" style={{ animationDuration: `${PATH_TIMES[i]}ms` }} />}
                </li>
              );
            })}
          </ol>
          <div className="included">
            <span className="caps">Included:</span>
            <ul>{l.included.map((item) => <li key={item}><IncludedIcon name={item} />{item}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
