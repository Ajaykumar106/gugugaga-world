import { ImageResponse } from 'next/og';

export const runtime = 'edge';

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          background: '#FDF5E6', // warm-cream
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#333333', // elegant-charcoal
          borderRadius: '50%',
          fontFamily: 'serif',
        }}
      >
        G
      </div>
    ),
    {
      ...size,
    }
  );
}
