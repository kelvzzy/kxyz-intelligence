import { ImageResponse } from 'next/og';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 12,
          background: 'linear-gradient(135deg, #071428, #0a1a32)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Gold accent dot */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            right: 10,
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: '#f0b429',
          }}
        />
        {/* K letter */}
        <span
          style={{
            fontSize: 38,
            fontWeight: 900,
            background: 'linear-gradient(135deg, #f0b429, #06b6d4)',
            backgroundClip: 'text',
            color: 'transparent',
            lineHeight: 1,
            marginTop: 4,
          }}
        >
          K
        </span>
      </div>
    ),
    { ...size }
  );
}
