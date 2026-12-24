import QRCode from 'qrcode';
import { useMemo } from 'react';
import { View } from 'react-native';
import { qrRuns } from '@tiffin/core';

const QUIET = 4; // modules of white border, so phone cameras find the code

/**
 * A QR code drawn with plain views (no native module, so no new app build): each row of dark modules
 * is a few runs. Module size is a whole number of points, so rows never show hairline gaps.
 */
export function QrCode({ value, size = 240 }: { value: string; size?: number }) {
  const qr = useMemo(() => {
    const code = QRCode.create(value, { errorCorrectionLevel: 'M' });
    const n = code.modules.size;
    return { n, runs: qrRuns(n, (r, c) => Boolean(code.modules.get(r, c))) };
  }, [value]);
  const cell = Math.max(1, Math.floor(size / (qr.n + QUIET * 2)));
  const side = cell * (qr.n + QUIET * 2);
  return (
    <View accessibilityRole="image" accessibilityLabel={value} style={{ width: side, height: side, backgroundColor: '#fff', alignSelf: 'center' }}>
      {qr.runs.map((runs, r) => runs.map(([start, length]) => (
        <View key={`${r}-${start}`}
          style={{ position: 'absolute', left: (QUIET + start) * cell, top: (QUIET + r) * cell, width: length * cell, height: cell, backgroundColor: '#000' }} />
      )))}
    </View>
  );
}
