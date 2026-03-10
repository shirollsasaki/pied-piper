import { useCurrentFrame, interpolate } from 'remotion';
import { monoFont, serifFont } from '../fonts.jsx';

const TASKS = [
  { agent: 'research-agent',   task: 'Researched 12 competitor pricing pages',  time: '02:41' },
  { agent: 'writer-agent',     task: 'Drafted 3 blog posts for next week',       time: '02:58' },
  { agent: 'finance-agent',    task: 'Reconciled March expense reports',          time: '03:02' },
  { agent: 'sales-agent',      task: 'Qualified 47 inbound leads',                time: '03:08' },
  { agent: 'support-agent',    task: 'Resolved 19 customer tickets',              time: '03:11' },
  { agent: 'deploy-agent',     task: 'Shipped build #847 to production',          time: '03:17' },
  { agent: 'scheduler-agent',  task: 'Booked 6 meetings for the week',            time: '03:19' },
  { agent: 'analytics-agent',  task: 'Generated weekly growth report',            time: '03:22' },
];

const AGENT_COLORS = {
  'research-agent':   '#4a9eff',
  'writer-agent':     '#af52de',
  'finance-agent':    '#ffbd2e',
  'sales-agent':      '#ff9500',
  'support-agent':    '#00c49f',
  'deploy-agent':     '#00ff41',
  'scheduler-agent':  '#ff3b30',
  'analytics-agent':  '#5ac8fa',
};

// Scene 7 — Dark. Full stream of completed agent tasks scrolling in.
// 810–960f (5s)
export const S7TaskStream = ({ from }) => {
  const f = useCurrentFrame() - from;
  const dur = 150;

  const op = interpolate(f, [0, 15, dur - 10, dur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const headerOp = interpolate(f, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{
      width:'100%', height:'100%',
      background:'#030508',
      display:'flex', alignItems:'center', justifyContent:'center',
      opacity: op,
    }}>
      <div style={{ width: 760 }}>
        {/* Header */}
        <div style={{
          display:'flex', justifyContent:'space-between', alignItems:'center',
          marginBottom: 20, opacity: headerOp,
        }}>
          <div style={{ fontFamily: serifFont, fontStyle:'italic', fontSize: 32, color:'#fff' }}>
            Tonight's work
          </div>
          <div style={{ fontFamily: monoFont, fontSize: 11, color:'#00ff41', background:'rgba(0,255,65,0.08)', padding:'5px 12px', borderRadius: 20, border:'1px solid rgba(0,255,65,0.15)' }}>
            8 agents • 0 errors
          </div>
        </div>

        {/* Task rows */}
        <div style={{ display:'flex', flexDirection:'column', gap: 2 }}>
          {TASKS.map((task, i) => {
            const revealAt = i * 14;
            const taskOp = interpolate(f, [revealAt, revealAt + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            const taskX = interpolate(f, [revealAt, revealAt + 12], [-15, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            const color = AGENT_COLORS[task.agent];

            return (
              <div key={i} style={{
                opacity: taskOp,
                transform: `translateX(${taskX}px)`,
                display:'flex', alignItems:'center', gap: 12,
                padding:'10px 14px',
                background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                borderRadius: 6,
                borderLeft: `2px solid ${color}`,
              }}>
                {/* Checkmark */}
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  background: `${color}22`, border:`1.5px solid ${color}`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  flexShrink: 0,
                }}>
                  <span style={{ color, fontSize: 10, fontWeight: 'bold' }}>✓</span>
                </div>
                {/* Agent name */}
                <div style={{ fontFamily: monoFont, fontSize: 11, color, width: 140, flexShrink: 0 }}>
                  {task.agent}
                </div>
                {/* Task */}
                <div style={{ fontFamily: monoFont, fontSize: 13, color:'#e6edf3', flex: 1 }}>
                  {task.task}
                </div>
                {/* Time */}
                <div style={{ fontFamily: monoFont, fontSize: 11, color:'#444', flexShrink: 0 }}>
                  {task.time}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
