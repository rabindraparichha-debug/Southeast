import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Tone } from '@/lib/platform';
import { colors, space } from './theme';
import { Muted } from './ui';

// Small building blocks of the platform team's screens and the owner's Share screen (G2).

const TONES: Record<Tone, { bg: string; fg: string }> = {
  gray: { bg: '#F1F5F9', fg: colors.inkSoft },
  green: { bg: '#DCFCE7', fg: '#166534' },
  amber: { bg: '#FEF3C7', fg: '#92400E' },
  red: { bg: '#FEE2E2', fg: '#991B1B' },
  blue: { bg: '#DBEAFE', fg: '#1E40AF' },
};

export function Pill({ label, tone = 'gray' }: { label: string; tone?: Tone }) {
  const c = TONES[tone];
  return <Text style={[styles.pill, { backgroundColor: c.bg, color: c.fg }]}>{label}</Text>;
}

/** A tappable row with a title, a line under it and a chevron. */
export function MenuRow({ title, hint, warn, onPress, testID }: { title: string; hint?: string; warn?: boolean; onPress: () => void; testID?: string }) {
  return (
    <Pressable style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]} onPress={onPress} accessibilityRole="button" testID={testID}>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle}>{title}</Text>
        {hint ? warn ? <Text style={styles.warn}>{hint}</Text> : <Muted>{hint}</Muted> : null}
      </View>
      <Text style={styles.chev}>›</Text>
    </Pressable>
  );
}

/** "Label: value" on one line (a lead's details). */
export function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.fact}>
      <Text style={styles.factLabel}>{label}</Text>
      <View style={styles.factValue}>{typeof children === 'string' ? <Text style={styles.factText}>{children}</Text> : children}</View>
    </View>
  );
}

/** A coloured message box (saved, warnings). */
export function Notice({ tone = 'gray', children }: { tone?: Tone; children: ReactNode }) {
  const c = TONES[tone];
  return (
    <View style={[styles.notice, { backgroundColor: c.bg }]}>
      <Text style={{ color: c.fg, fontSize: 14 }}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: { alignSelf: 'flex-start', overflow: 'hidden', borderRadius: 999, paddingHorizontal: space(2), paddingVertical: 2, fontSize: 12, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', gap: space(2), paddingVertical: space(2) },
  rowTitle: { fontSize: 16, fontWeight: '600', color: colors.ink },
  warn: { fontSize: 14, fontWeight: '600', color: colors.jain },
  chev: { fontSize: 24, color: colors.muted },
  fact: { flexDirection: 'row', gap: space(3), paddingVertical: space(1), borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  factLabel: { width: 130, fontSize: 14, color: colors.muted },
  factValue: { flex: 1 },
  factText: { fontSize: 14, color: colors.ink },
  notice: { borderRadius: 10, padding: space(3) },
});
