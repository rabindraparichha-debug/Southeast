import { useCallback, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { addDays, istDate } from '@tiffin/core';
import { supabase } from '@/lib/supabase';
import { useFlags } from '@/lib/flags';
import { friendlyError } from '@/lib/errors';
import { pct, showVendors, sourceLabel, type DemandGap, type FunnelRow } from '@/lib/platform';
import { Card, Chip, ErrorText, Label, Muted } from '@/components/ui';
import { MenuRow } from '@/components/platform-ui';
import { colors, space } from '@/components/theme';
import { t } from '@/i18n';

const PERIODS = [7, 30, 90] as const;
const KEYS = ['leads', 'qualified', 'matched', 'chose', 'trial', 'converted', 'renewed', 'waitlist', 'lost'] as const;
type Counts = Record<(typeof KEYS)[number], number>;

// Funnel and demand gaps (G2): the web admin's funnel by lead creation date (IST), stage to stage,
// per source and campaign, and where waitlisted leads are (recruit kitchens there).
export default function Funnel() {
  const flags = useFlags();
  const [days, setDays] = useState<(typeof PERIODS)[number]>(30);
  const [rows, setRows] = useState<FunnelRow[]>([]);
  const [gaps, setGaps] = useState<DemandGap[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const to = istDate();
    const [f, g] = await Promise.all([
      supabase.rpc('lead_funnel', { p_from: addDays(to, -(days - 1)), p_to: to }),
      supabase.rpc('demand_gaps'),
    ]);
    setLoading(false);
    const e = f.error ?? g.error;
    if (e) return setError(friendlyError(e));
    setError('');
    setRows((f.data ?? []) as FunnelRow[]);
    setGaps((g.data ?? []) as DemandGap[]);
  }, [days]);
  useFocusEffect(useCallback(() => void load(), [load]));

  const total = KEYS.reduce((acc, k) => ({ ...acc, [k]: rows.reduce((s, r) => s + r[k], 0) }), {} as Counts);

  return (
    <ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}>
      <View style={styles.chips}>
        {PERIODS.map((n) => <Chip key={n} label={t('funnel.days', { n })} selected={days === n} onPress={() => setDays(n)} />)}
      </View>
      <ErrorText>{error}</ErrorText>
      <Card>
        <Label>{t('funnel.total')}</Label>
        <Stages c={total} />
        <Muted>{t('funnel.stageHelp')}</Muted>
      </Card>
      {rows.length === 0 && !loading && <Muted>{t('funnel.none')}</Muted>}
      {rows.map((r) => (
        <Card key={`${r.source}-${r.campaign}`}>
          <Text style={styles.title}>{sourceLabel(r.source)} · {r.campaign}</Text>
          <Stages c={r} />
        </Card>
      ))}

      <Label>{t('funnel.gaps')}</Label>
      <Muted>{t('funnel.gapsHelp')}</Muted>
      {gaps.length === 0 && !loading && <Muted>{t('funnel.noGaps')}</Muted>}
      {gaps.map((g) => (
        <Card key={g.area}>
          <Text style={styles.title}>{g.area}</Text>
          <Muted>{t('funnel.gapRow', { n: g.waiting, l: g.lunch, d: g.dinner })}</Muted>
          <Muted>{g.nearest_kitchen ? t('funnel.nearest', { kitchen: g.nearest_kitchen, km: g.nearest_km ?? '—' }) : t('funnel.noNearest')}</Muted>
          {g.open_applications > 0 && showVendors(flags)
            ? <MenuRow title={t('funnel.applications', { n: g.open_applications })} onPress={() => router.push('/platform/vendors')} />
            : <Text style={styles.recruit}>{g.open_applications > 0 ? t('funnel.applications', { n: g.open_applications }) : t('funnel.recruit')}</Text>}
        </Card>
      ))}
    </ScrollView>
  );
}

/** One funnel line: each stage, with its share of the stage before it next to the number. */
function Stages({ c }: { c: Counts }) {
  const items: { label: string; n: string; share?: string }[] = [
    { label: t('funnel.leads'), n: String(c.leads) },
    { label: t('funnel.qualified'), n: String(c.qualified), share: pct(c.qualified, c.leads) },
    { label: t('funnel.trial'), n: String(c.trial), share: pct(c.trial, c.qualified) },
    { label: t('funnel.plan'), n: String(c.converted), share: pct(c.converted, c.trial) },
    { label: t('funnel.renewed'), n: String(c.renewed), share: pct(c.renewed, c.converted) },
    { label: t('funnel.waitlist'), n: String(c.waitlist) },
    { label: t('funnel.lost'), n: String(c.lost) },
    { label: t('funnel.leadToPlan'), n: pct(c.converted, c.leads) },
  ];
  return (
    <View style={styles.grid}>
      {items.map((i) => (
        <View key={i.label} style={styles.cell}>
          <Text style={styles.n}>
            {i.n}
            {i.share && i.share !== '—' ? <Text style={styles.share}>{`  ${i.share}`}</Text> : null}
          </Text>
          <Muted>{i.label}</Muted>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: space(4), gap: space(3) },
  chips: { flexDirection: 'row', gap: space(2) },
  title: { fontSize: 15, fontWeight: '600', color: colors.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: space(2) },
  cell: { width: '25%', minWidth: 80 },
  n: { fontSize: 18, fontWeight: '700', color: colors.ink },
  share: { fontSize: 12, fontWeight: '600', color: colors.muted },
  recruit: { fontSize: 14, fontWeight: '600', color: colors.jain },
});
