import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          borderRadius: 40,
          background: 'linear-gradient(135deg, #071428, #0a1a32)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 22,
            right: 28,
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: '#f0b429',
          }}
        />
        <span
          style={{
            fontSize: 110,
            fontWeight: 900,
            background: 'linear-gradient(135deg, #f0b429, #06b6d4)',
            backgroundClip: 'text',
            color: 'transparent',
            lineHeight: 1,
            marginTop: 10,
          }}
        >
          K
        </span>
      </div>
    ),
    { ...size }
  );
}
