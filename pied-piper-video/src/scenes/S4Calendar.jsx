import { useCurrentFrame, interpolate } from 'remotion';
import { serifFont, monoFont } from '../fonts.jsx';

const EVENTS = [
  { day: 7,  time: '09:00', title: 'Investor call — Q1 recap',   color: '#4a9eff', col: 1 },
  { day: 7,  time: '11:00', title: 'Team sync — agent roadmap',  color: '#00ff41', col: 2 },
  { day: 8,  time: '14:00', title: 'Press interview — TechCrunch', color: '#ff9500', col: 1 },
  { day: 9,  time: '10:00', title: 'Board pre-read review',       color: '#af52de', col: 2 },
  { day: 10, time: '15:00', title: 'Enterprise demo — Acme Corp', color: '#ff3b30', col: 1 },
  { day: 11, time: '09:30', title: 'Weekly all-hands',            color: '#4a9eff', col: 2 },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const dates = [7, 8, 9, 10, 11];

// Scene 4 — Dark. Calendar fills with agent-scheduled events.
// 390–540f (5s)
export const S4Calendar = ({ from }) => {
  const f = useCurrentFrame() - from;
  const dur = 150;

  const op = interpolate(f, [0, 15, dur - 10, dur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const captionOp = interpolate(f, [100, 125], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const captionY = interpolate(f, [100, 125], [8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{
      width:'100%', height:'100%',
      background:'#030508',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      opacity: op,
    }}>
      {/* Calendar container */}
      <div style={{ width: 700, background:'#0d1117', borderRadius: 12, border:'1px solid #21262d', overflow:'hidden' }}>

        {/* Calendar header */}
        <div style={{
          background:'#161b22', padding:'14px 20px',
          display:'flex', justifyContent:'space-between', alignItems:'center',
          borderBottom:'1px solid #21262d',
        }}>
          <div style={{ fontFamily: serifFont, fontStyle:'italic', fontSize: 20, color:'#fff' }}>March 2026</div>
          <div style={{ fontFamily: monoFont, fontSize: 11, color:'#00ff41', background:'rgba(0,255,65,0.1)', padding:'4px 10px', borderRadius: 20, border:'1px solid rgba(0,255,65,0.2)' }}>
            ● Agent scheduling active
          </div>
        </div>

        {/* Day headers */}
        <div style={{ display:'grid', gridTemplateColumns: 'repeat(5, 1fr)', borderBottom:'1px solid #21262d' }}>
          {days.map((d, i) => (
            <div key={d} style={{
              padding:'10px 14px', borderRight: i < 4 ? '1px solid #21262d' : 'none',
              display:'flex', flexDirection:'column', gap: 3,
            }}>
              <div style={{ fontFamily: monoFont, fontSize: 10, color:'#555', textTransform:'uppercase', letterSpacing: 1 }}>{d}</div>
              <div style={{ fontFamily: monoFont, fontSize: 18, color:'#e6edf3', fontWeight: 700 }}>{dates[i]}</div>
            </div>
          ))}
        </div>

        {/* Event grid */}
        <div style={{ display:'grid', gridTemplateColumns: 'repeat(5, 1fr)', minHeight: 200, padding:'12px 0 16px 0', gap: 0 }}>
          {dates.map((date, di) => {
            const dayEvents = EVENTS.filter(e => e.day === date);
            return (
              <div key={date} style={{
                padding:'0 10px',
                borderRight: di < 4 ? '1px solid #21262d' : 'none',
                display:'flex', flexDirection:'column', gap: 6,
              }}>
                {dayEvents.map((evt, ei) => {
                  const evtIndex = EVENTS.indexOf(evt);
                  const revealAt = evtIndex * 18;
                  const evtOp = interpolate(f, [revealAt, revealAt + 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                  const evtY = interpolate(f, [revealAt, revealAt + 15], [8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

                  return (
                    <div key={ei} style={{
                      opacity: evtOp,
                      transform: `translateY(${evtY}px)`,
                      background: `${evt.color}18`,
                      border: `1px solid ${evt.color}44`,
                      borderLeft: `3px solid ${evt.color}`,
                      borderRadius: 5,
                      padding:'6px 8px',
                    }}>
                      <div style={{ fontFamily: monoFont, fontSize: 9, color: evt.color, marginBottom: 2 }}>{evt.time}</div>
                      <div style={{ fontFamily: monoFont, fontSize: 10, color:'#e6edf3', lineHeight: 1.3 }}>{evt.title}</div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Caption */}
      <div style={{
        marginTop: 24,
        fontFamily: serifFont, fontStyle:'italic', fontSize: 36, color:'#fff',
        opacity: captionOp, transform: `translateY(${captionY}px)`,
      }}>
        You didn't schedule any of this.
      </div>
    </div>
  );
};
