import { useCallback, useState } from 'react';
import { FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { formatIstDateTime, formatPaise } from '@tiffin/core';
import { supabase } from '@/lib/supabase';
import { friendlyError } from '@/lib/errors';
import {
  LEAD_SOURCES, LEAD_STATUSES, LEAD_TONE, sourceLabel, statusLabel, type AdminLeadRow, type LeadSource, type LeadStatus,
} from '@/lib/platform';
import { Button, Chip, DIET_LABEL, ErrorText, Input, Muted } from '@/components/ui';
import { Pill } from '@/components/platform-ui';
import { colors, radius, space } from '@/components/theme';
import { locale, t } from '@/i18n';

// Lead console (G2): every channel's leads, newest first, with the web admin's filters. Phones are
// masked here; the lead page shows one on request (logged).
export default function Leads() {
  const [status, setStatus] = useState<LeadStatus | undefined>();
  const [source, setSource] = useState<LeadSource | undefined>();
  const [text, setText] = useState('');
  const [q, setQ] = useState('');
  const [rows, setRows] = useState<AdminLeadRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error: e } = await supabase.rpc('admin_leads', { p_status: status, p_source: source, p_search: q || undefined, p_limit: 200 });
    setLoading(false);
    if (e) return setError(friendlyError(e));
    setError('');
    setRows((Array.isArray(data) ? data : []) as unknown as AdminLeadRow[]);
  }, [status, source, q]);
  useFocusEffect(useCallback(() => void load(), [load]));

  const header = (
    <View style={styles.header}>
      <Button title={`+ ${t('platform.newLead')}`} onPress={() => router.push('/platform/new-lead')} />
      <Input value={text} onChangeText={setText} placeholder={t('leads.search')} returnKeyType="search"
        onSubmitEditing={() => setQ(text.trim())} onBlur={() => setQ(text.trim())} autoCapitalize="none" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <Chip label={t('leads.all')} selected={!status} onPress={() => setStatus(undefined)} />
        {LEAD_STATUSES.map((s) => <Chip key={s} label={statusLabel(s)} selected={status === s} onPress={() => setStatus(status === s ? undefined : s)} />)}
      </ScrollView>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <Chip label={t('leads.allSources')} selected={!source} onPress={() => setSource(undefined)} />
        {LEAD_SOURCES.map((s) => <Chip key={s} label={sourceLabel(s)} selected={source === s} onPress={() => setSource(source === s ? undefined : s)} />)}
      </ScrollView>
      <ErrorText>{error}</ErrorText>
    </View>
  );

  return (
    <FlatList
      data={rows}
      keyExtractor={(l) => l.id}
      ListHeaderComponent={header}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
      ListEmptyComponent={loading ? undefined : <Muted>{t('leads.none')}</Muted>}
      renderItem={({ item: l }) => <LeadRow lead={l} />}
    />
  );
}

function LeadRow({ lead: l }: { lead: AdminLeadRow }) {
  const wants = [
    l.slots?.map((s) => t(`slot.${s}`)).join(' + '),
    l.diet ? DIET_LABEL[l.diet] : null,
    l.budget_per_meal_paise ? `~${formatPaise(l.budget_per_meal_paise)}` : null,
  ].filter(Boolean).join(' · ');
  return (
    <Pressable style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]} accessibilityRole="button"
      onPress={() => router.push({ pathname: '/platform/lead/[id]', params: { id: l.id } })}>
      <View style={styles.rowTop}>
        <Text style={styles.name} numberOfLines={1}>{l.name || t('leads.noName')}</Text>
        <Pill label={statusLabel(l.status)} tone={LEAD_TONE[l.status]} />
      </View>
      <Muted>{[l.phone, l.area].filter(Boolean).join(' · ')}</Muted>
      <Muted>{[sourceLabel(l.source), l.campaign].filter(Boolean).join(' · ')}{wants ? ` · ${wants}` : ''}</Muted>
      <Muted>
        {[l.chosen_kitchen ?? (l.matches ? t('leads.matched', { n: l.matches }) : null), formatIstDateTime(l.created_at, locale())]
          .filter(Boolean).join(' · ')}
      </Muted>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { padding: space(4), gap: space(2) },
  header: { gap: space(2), marginBottom: space(1) },
  chips: { gap: space(2), paddingVertical: space(1) },
  row: { backgroundColor: colors.card, borderRadius: radius, borderWidth: 1, borderColor: colors.line, padding: space(3), gap: 2 },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space(2) },
  name: { flex: 1, fontSize: 16, fontWeight: '600', color: colors.ink },
});
