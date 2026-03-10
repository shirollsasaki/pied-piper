import { useCurrentFrame, interpolate } from 'remotion';
import { monoFont, serifFont } from '../fonts.jsx';

const DEPLOY_STEPS = [
  { label: 'Clone repo',          t: 0  },
  { label: 'Run test suite',      t: 15 },
  { label: 'Build production',    t: 35 },
  { label: 'Push to staging',     t: 55 },
  { label: 'Run smoke tests',     t: 75 },
  { label: 'Deploy to prod',      t: 100 },
  { label: '847 users notified',  t: 120 },
];

const Step = ({ label, t, f }) => {
  const done = f >= t + 10;
  const active = f >= t && f < t + 10;
  const op = interpolate(f, [t, t + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ display:'flex', alignItems:'center', gap: 10, opacity: op }}>
      <div style={{
        width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
        background: done ? '#00ff41' : active ? '#ffbd2e' : '#21262d',
        border: `2px solid ${done ? '#00ff41' : active ? '#ffbd2e' : '#30363d'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 9, color: '#000', fontWeight: 'bold',
        transition: 'background 0.2s',
      }}>
        {done ? '✓' : ''}
      </div>
      <div style={{
        fontFamily: monoFont, fontSize: 13,
        color: done ? '#e6edf3' : active ? '#ffbd2e' : '#555',
      }}>
        {label}
        {active ? <span style={{ opacity: Math.sin(f * 0.5) > 0 ? 1 : 0, marginLeft: 4 }}>▋</span> : null}
      </div>
      {done && (
        <div style={{ fontFamily: monoFont, fontSize: 11, color:'#555', marginLeft:'auto' }}>done</div>
      )}
    </div>
  );
};

// Scene 5 — Split. Left: deployment pipeline. Right: big text "3:17 AM"
// 540–690f (5s)
export const S5CodeDeploy = ({ from }) => {
  const f = useCurrentFrame() - from;
  const dur = 150;

  const op     = interpolate(f, [0, 15, dur - 10, dur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rightOp = interpolate(f, [30, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const timeOp  = interpolate(f, [80, 105], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ width:'100%', height:'100%', display:'flex', opacity: op }}>

      {/* Left — dark panel, deployment pipeline */}
      <div style={{
        width:'55%', height:'100%',
        background:'#030508',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <div style={{ width: 340 }}>
          <div style={{ fontFamily: monoFont, fontSize: 11, color:'#4a9eff', marginBottom: 16, letterSpacing: 1 }}>
            PIED PIPER AGENT  •  DEPLOY #847
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
            {DEPLOY_STEPS.map((s, i) => <Step key={i} label={s.label} t={s.t} f={f} />)}
          </div>
        </div>
      </div>

      {/* Right — white panel, text */}
      <div style={{
        width:'45%', height:'100%',
        background:'#fff',
        display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center',
        padding:'0 50px',
      }}>
        <div style={{ opacity: rightOp, fontFamily: serifFont }}>
          <div style={{ color:'#111', fontSize: 42, fontStyle:'italic', lineHeight: 1.2, marginBottom: 16 }}>
            You didn't<br />write any<br />of this.
          </div>
        </div>
        <div style={{
          opacity: timeOp, fontFamily: monoFont,
          fontSize: 13, color:'#bbb', letterSpacing: 1,
        }}>
          shipped at 3:17 AM
        </div>
      </div>
    </div>
  );
};
