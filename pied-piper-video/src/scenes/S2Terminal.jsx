import { useCurrentFrame, interpolate } from 'remotion';
import { monoFont, serifFont } from '../fonts.jsx';

const COMMANDS = [
  { cmd: '> agent.run("draft Q1 investor update")', delay: 0,  result: '✓  drafted  investor_update_Q1.md', rDelay: 28 },
  { cmd: '> agent.run("reply to urgent emails")',   delay: 40, result: '✓  replied  14 emails processed', rDelay: 68 },
  { cmd: '> agent.run("book travel for Thursday")', delay: 85, result: '✓  booked   SFO→NYC, seat 14A, hotel confirmed', rDelay: 112 },
  { cmd: '> agent.run("prep tomorrow\'s briefing")', delay: 130, result: '✓  complete  briefing_2026-03-07.pdf', rDelay: 155 },
];

const TypedLine = ({ text, startFrame, f, color = '#00ff41', prefix = false }) => {
  const progress = interpolate(f, [startFrame, startFrame + text.length * 0.7], [0, text.length], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const visible = text.slice(0, Math.floor(progress));
  const showCursor = f >= startFrame && f < startFrame + text.length * 0.7 + 6;

  return (
    <div style={{ color, fontFamily: monoFont, fontSize: 13.5, lineHeight: 1.6, whiteSpace: 'nowrap' }}>
      {visible}{showCursor ? <span style={{ opacity: Math.sin(f * 0.4) > 0 ? 1 : 0 }}>▋</span> : null}
    </div>
  );
};

// Scene 2 — Agent terminal running tasks. Dark bg.
// 90–240f (5s)
export const S2Terminal = ({ from }) => {
  const f = useCurrentFrame() - from;
  const dur = 150;

  const op  = interpolate(f, [0, 15, dur - 10, dur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ttlOp = interpolate(f, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ width:'100%', height:'100%', background:'#030508', display:'flex', alignItems:'center', justifyContent:'center', opacity: op }}>

      {/* Left label */}
      <div style={{
        position: 'absolute', left: 70, top: '50%', transform: 'translateY(-50%)',
        fontFamily: serifFont, color: '#fff', fontSize: 44, fontStyle: 'italic',
        opacity: ttlOp, lineHeight: 1.3, maxWidth: 240,
      }}>
        While you<br />slept,
      </div>

      {/* Terminal window */}
      <div style={{
        position: 'absolute', right: 70, top: '50%', transform: 'translateY(-50%)',
        width: 580, background: '#0d1117', borderRadius: 10,
        border: '1px solid #21262d', boxShadow: '0 20px 80px rgba(0,0,0,0.8)',
        overflow: 'hidden',
      }}>
        {/* Title bar */}
        <div style={{ height: 34, background: '#161b22', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 7 }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27c93f' }} />
          <div style={{ flex: 1, textAlign: 'center', color: '#555', fontFamily: monoFont, fontSize: 11 }}>
            pied-piper-agent — zsh
          </div>
        </div>

        {/* Terminal body */}
        <div style={{ padding: '16px 18px', minHeight: 200 }}>
          <div style={{ color: '#4a9eff', fontFamily: monoFont, fontSize: 11, marginBottom: 12, opacity: 0.6 }}>
            Agent session started • {new Date('2026-03-07T03:14:00').toLocaleTimeString()}
          </div>

          {COMMANDS.map((item, i) => (
            <div key={i} style={{ marginBottom: 6 }}>
              <TypedLine text={item.cmd} startFrame={item.delay} f={f} color="#e6edf3" />
              {f >= item.rDelay && (
                <div style={{
                  color: '#00ff41', fontFamily: monoFont, fontSize: 13.5, lineHeight: 1.6,
                  opacity: interpolate(f, [item.rDelay, item.rDelay + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                }}>
                  {item.result}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
