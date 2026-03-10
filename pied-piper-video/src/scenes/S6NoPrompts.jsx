import { useCurrentFrame, interpolate } from 'remotion';
import { serifFont } from '../fonts.jsx';

// Scene 6 — Pure black. Three punchy lines build up.
// 690–810f (4s)
export const S6NoPrompts = ({ from }) => {
  const f = useCurrentFrame() - from;
  const dur = 120;

  const op    = interpolate(f, [0, 12, dur - 10, dur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const l1op  = interpolate(f, [8,  28],  [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const l2op  = interpolate(f, [35, 55],  [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const l3op  = interpolate(f, [65, 85],  [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const l1y   = interpolate(f, [8,  28],  [8,  0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const l2y   = interpolate(f, [35, 55],  [8,  0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const l3y   = interpolate(f, [65, 85],  [8,  0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{
      width:'100%', height:'100%', background:'#000',
      display:'flex', flexDirection:'column',
      alignItems:'flex-start', justifyContent:'center',
      paddingLeft: 100, opacity: op,
      fontFamily: serifFont,
    }}>
      <div style={{ opacity: l1op, transform:`translateY(${l1y}px)`, color:'#fff', fontSize:52, fontStyle:'italic' }}>
        No prompts.
      </div>
      <div style={{ opacity: l2op, transform:`translateY(${l2y}px)`, color:'#fff', fontSize:52, fontStyle:'italic', marginTop: 4 }}>
        No clicks.
      </div>
      <div style={{ opacity: l3op, transform:`translateY(${l3y}px)`, color:'rgba(255,255,255,0.5)', fontSize:40, fontStyle:'italic', marginTop: 12 }}>
        Just work, done.
      </div>
    </div>
  );
};
