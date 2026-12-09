import { ImageResponse } from 'next/og';

export const alt = 'SecurePal — Managed IT Support & Cybersecurity for Australian Businesses';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #101e35 0%, #1b2c47 60%, #12263e 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top brand badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <div
            style={{
              width: '18px',
              height: '18px',
              borderRadius: '9999px',
              backgroundColor: '#42d4bd',
            }}
          />
          <span
            style={{
              fontSize: '26px',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: '#42d4bd',
            }}
          >
            SECUREPAL
          </span>
          <span
            style={{
              fontSize: '20px',
              color: '#94a3b8',
              marginLeft: '8px',
            }}
          >
            securepal.com.au
          </span>
        </div>

        {/* Main headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '960px',
          }}
        >
          <div
            style={{
              fontSize: '60px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: '#ffffff',
            }}
          >
            Managed IT &amp; Cybersecurity for Australian Businesses
          </div>
          <div
            style={{
              fontSize: '28px',
              lineHeight: 1.4,
              color: '#cbd5e1',
            }}
          >
            Practical IT support, Microsoft 365, cloud infrastructure, and business continuity.
          </div>
        </div>

        {/* Bottom accent bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#94a3b8',
          }}
        >
          <span>Sydney &amp; Australia-wide Support</span>
          <span style={{ color: '#42d4bd', fontWeight: 600 }}>
            (02) 9051 0054
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
