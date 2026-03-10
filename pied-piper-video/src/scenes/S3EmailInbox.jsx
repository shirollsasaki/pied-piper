import { useCurrentFrame, interpolate } from 'remotion';
import { serifFont, monoFont } from '../fonts.jsx';

const EMAILS = [
  { from: 'investors@sequoia.com',  subject: 'Re: Q1 Update — looks strong',   time: '3:14 AM', tag: 'Replied' },
  { from: 'board@piedpiper.com',    subject: 'Pre-read for Thursday meeting',   time: '3:14 AM', tag: 'Summarized' },
  { from: 'alice@enterprise.io',    subject: 'Contract renewal questions',      time: '3:15 AM', tag: 'Replied' },
  { from: 'press@techcrunch.com',   subject: 'Interview request — autonomous', time: '3:15 AM', tag: 'Scheduled' },
  { from: 'team@github.com',        subject: 'Build #847 passed — deployed',    time: '3:16 AM', tag: 'Noted' },
  { from: 'legal@partners.com',     subject: 'NDA signature needed',            time: '3:16 AM', tag: 'Signed' },
];

const EmailRow = ({ email, f, revealAt, archiveAt }) => {
  const rowOp   = interpolate(f, [revealAt, revealAt + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const strikeW = interpolate(f, [archiveAt, archiveAt + 18], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const tagOp   = interpolate(f, [archiveAt + 5, archiveAt + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rowDim  = interpolate(f, [archiveAt + 15, archiveAt + 30], [1, 0.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{
      opacity: rowOp * rowDim,
      display: 'flex', alignItems: 'center',
      padding: '11px 0',
      borderBottom: '1px solid #f0f0f0',
      gap: 12,
      position: 'relative',
    }}>
      <div style={{ width: 8, height: 8, borderRadius: '50%', background: rowDim < 0.9 ? 'transparent' : '#4a9eff', flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, color: '#888', fontFamily: monoFont }}>{email.from}</div>
        <div style={{ fontSize: 14, color: '#111', fontFamily: "'Arial', sans-serif", whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', position: 'relative' }}>
          {email.subject}
          {/* Strikethrough line */}
          <div style={{
            position: 'absolute', top: '50%', left: 0,
            width: `${strikeW}%`, height: 1.5, background: '#aaa',
          }} />
        </div>
      </div>
      {/* Agent tag badge */}
      <div style={{
        opacity: tagOp, flexShrink: 0,
        background: '#e8fef0', color: '#00a63e',
        fontSize: 10, fontFamily: monoFont,
        padding: '3px 8px', borderRadius: 20,
        border: '1px solid #b3f0c8',
      }}>
        ✓ {email.tag}
      </div>
      <div style={{ color: '#bbb', fontSize: 11, fontFamily: monoFont, flexShrink: 0 }}>{email.time}</div>
    </div>
  );
};

// Scene 3 — White. Email inbox auto-clearing. Agent processes every email.
// 240–390f (5s)
export const S3EmailInbox = ({ from }) => {
  const f = useCurrentFrame() - from;
  const dur = 150;

  const op       = interpolate(f, [0, 12, dur - 10, dur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const countNum = Math.max(0, EMAILS.length - Math.floor(interpolate(f, [30, 140], [0, EMAILS.length + 0.5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
  const captionOp = interpolate(f, [100, 125], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ width:'100%', height:'100%', background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', opacity: op }}>
      <div style={{ width: 560 }}>

        {/* Inbox header */}
        <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom: 16, paddingBottom: 12, borderBottom: '2px solid #111' }}>
          <div style={{ fontFamily: serifFont, fontSize: 28, fontStyle:'italic', color:'#111' }}>Inbox</div>
          <div style={{
            fontFamily: monoFont, fontSize: 13,
            color: countNum === 0 ? '#00a63e' : '#111',
          }}>
            {countNum === 0 ? '✓ inbox zero' : `${countNum} unread`}
          </div>
        </div>

        {/* Email rows */}
        {EMAILS.map((email, i) => (
          <EmailRow
            key={i} email={email} f={f}
            revealAt={i * 8}
            archiveAt={30 + i * 18}
          />
        ))}

        {/* Caption */}
        <div style={{
          marginTop: 18, textAlign:'right',
          fontFamily: serifFont, fontStyle:'italic', fontSize: 18, color:'#888',
          opacity: captionOp,
        }}>
          You didn't reply to any of these.
        </div>
      </div>
    </div>
  );
};
