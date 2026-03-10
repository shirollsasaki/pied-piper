import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { monoFont, serifFont } from '../fonts.jsx';

// Pied Piper app screen — shows live agent dashboard
const AgentDashboard = ({ rotation = 0 }) => (
  <div style={{
    width: 200, height: 380,
    background: '#000',
    borderRadius: 32,
    border: '3px solid #1a1a1a',
    boxShadow: '0 30px 100px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
    overflow: 'hidden',
    transform: `rotate(${rotation}deg)`,
    display: 'flex', flexDirection: 'column',
  }}>
    {/* Status bar */}
    <div style={{ height: 32, background: '#0a0a0a', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ width: 60, height: 5, background: '#1a1a1a', borderRadius: 3 }} />
    </div>

    {/* Content */}
    <div style={{ flex: 1, padding: '12px 14px', display:'flex', flexDirection:'column', gap: 10, background:'#050810' }}>

      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ fontFamily: monoFont, fontSize: 10, color:'#fff', fontWeight:700, letterSpacing: 0.5 }}>
          PP <span style={{ color:'#00ff41' }}>●</span>
        </div>
        <div style={{ fontFamily: monoFont, fontSize: 9, color:'#00ff41' }}>LIVE</div>
      </div>

      {/* Big uptime stat */}
      <div style={{ background:'rgba(0,255,65,0.07)', borderRadius: 8, padding:'8px 10px', border:'1px solid rgba(0,255,65,0.15)' }}>
        <div style={{ fontFamily: monoFont, fontSize: 8, color:'#00ff41', marginBottom: 3, letterSpacing: 1 }}>AGENTS ACTIVE</div>
        <div style={{ fontFamily: monoFont, fontSize: 26, color:'#fff', fontWeight: 700, lineHeight: 1 }}>8</div>
        <div style={{ fontFamily: monoFont, fontSize: 8, color:'#555', marginTop: 2 }}>autonomous • 0 errors</div>
      </div>

      {/* Mini agent list */}
      {['research', 'writer', 'sales', 'deploy'].map((name, i) => (
        <div key={i} style={{ display:'flex', alignItems:'center', gap: 7 }}>
          <div style={{ width: 5, height: 5, borderRadius:'50%', background:'#00ff41', flexShrink:0 }} />
          <div style={{ fontFamily: monoFont, fontSize: 9, color:'#888', flex: 1 }}>{name}-agent</div>
          <div style={{ fontFamily: monoFont, fontSize: 8, color:'#333' }}>running</div>
        </div>
      ))}

      {/* Task counter */}
      <div style={{ marginTop:'auto', background:'#0d1117', borderRadius:8, padding:'8px 10px' }}>
        <div style={{ fontFamily: monoFont, fontSize: 8, color:'#555', marginBottom: 2 }}>TASKS COMPLETED</div>
        <div style={{ fontFamily: monoFont, fontSize: 20, color:'#4a9eff', fontWeight: 700 }}>847</div>
        <div style={{ fontFamily: monoFont, fontSize: 8, color:'#333' }}>since midnight</div>
      </div>
    </div>
  </div>
);

// Scene 8 — Sky gradient bg. Two phone mockups. Clean product reveal.
// 960–1140f (6s)
export const S8ProductReveal = ({ from }) => {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();
  const dur = 180;

  const bgOp = interpolate(f, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(f, [dur - 15, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const phone1x = spring({ frame: f - 10, fps, config: { damping: 20, stiffness: 60, mass: 1 }, from: -80, to: 0 });
  const phone2x = spring({ frame: f - 20, fps, config: { damping: 20, stiffness: 60, mass: 1 }, from: 80, to: 0 });
  const textOp  = interpolate(f, [60, 85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const textY   = interpolate(f, [60, 85], [15, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{
      width:'100%', height:'100%', position:'relative', overflow:'hidden',
      opacity: bgOp * fadeOut,
    }}>
      {/* Sky gradient */}
      <div style={{
        position:'absolute', inset: 0,
        background:'linear-gradient(180deg, #0a1628 0%, #0d2b52 30%, #1a4a8a 65%, #3a7ac8 85%, #6aaad8 100%)',
      }} />
      {/* Soft cloud glows */}
      <div style={{
        position:'absolute', inset: 0,
        background: [
          'radial-gradient(ellipse 100% 40% at 20% 60%, rgba(255,255,255,0.06) 0%, transparent 70%)',
          'radial-gradient(ellipse 80% 35% at 75% 50%, rgba(255,255,255,0.05) 0%, transparent 70%)',
        ].join(', '),
      }} />

      {/* Left phone */}
      <div style={{
        position:'absolute', left: -20, top:'50%',
        transform: `translateX(${phone1x}px) translateY(-50%) rotate(-10deg)`,
      }}>
        <AgentDashboard />
      </div>

      {/* Right phone */}
      <div style={{
        position:'absolute', right: -20, top:'50%',
        transform: `translateX(${phone2x}px) translateY(-50%) rotate(10deg)`,
      }}>
        <AgentDashboard />
      </div>

      {/* Center text */}
      <div style={{
        position:'absolute', top:'50%', left:'50%',
        transform:`translate(-50%, calc(-50% + ${textY}px))`,
        opacity: textOp, textAlign:'center',
      }}>
        <div style={{ fontFamily: serifFont, fontStyle:'italic', fontSize: 64, color:'#fff', textShadow:'0 2px 30px rgba(0,0,0,0.5)', lineHeight: 1.1 }}>
          better
        </div>
      </div>
    </div>
  );
};
