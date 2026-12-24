import { useCallback, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/session';
import { useFlags } from '@/lib/flags';
import { friendlyError } from '@/lib/errors';
import { showLeads, showPosters, showVendors, type PlatformMetrics } from '@/lib/platform';
import { Button, Card, ErrorText, Muted } from '@/components/ui';
import { MenuRow, Notice } from '@/components/platform-ui';
import { LanguagePicker } from '@/components/language-picker';
import { space } from '@/components/theme';
import { t } from '@/i18n';

// Platform team home (G2, D-193): the counts that need someone today, and the sales screens. Admins
// with a kitchen reach it from Account; admins without one start here.
export default function PlatformHome() {
  const { kitchen, signOut } = useAuth();
  const flags = useFlags();
  const [m, setM] = useState<PlatformMetrics | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error: e } = await supabase.rpc('platform_metrics');
    setLoading(false);
    if (e) return setError(friendlyError(e));
    setError('');
    setM((data ?? {}) as PlatformMetrics);
  }, []);
  useFocusEffect(useCallback(() => void load(), [load]));

  const leads = showLeads(flags);
  const vendors = showVendors(flags);
  const waitlist = m?.open?.waitlisted_leads ?? 0;
  const openApps = m?.open?.vendor_applications ?? 0;
  const escalated = m?.open?.escalated_complaints ?? 0;

  return (
    <ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}>
      <Muted>{t('platform.help')}</Muted>
      <ErrorText>{error}</ErrorText>
      {m?.kitchens && <Muted>{t('platform.kitchens', { live: m.kitchens.active, total: m.kitchens.total })}</Muted>}
      <Card>
        {leads && (
          <MenuRow title={t('platform.leads')} warn={waitlist > 0} testID="platform-leads"
            hint={t('platform.leadsCounts', { n: m?.last_7_days?.leads ?? 0, w: waitlist })} onPress={() => router.push('/platform/leads')} />
        )}
        {leads && <MenuRow title={t('platform.newLead')} onPress={() => router.push('/platform/new-lead')} />}
        {leads && <MenuRow title={t('platform.funnel')} hint={t('platform.funnelHint')} onPress={() => router.push('/platform/funnel')} />}
        {vendors && (
          <MenuRow title={t('platform.vendors')} hint={t('platform.vendorsCount', { n: openApps })} warn={openApps > 0}
            onPress={() => router.push('/platform/vendors')} />
        )}
        {showPosters(flags) && <MenuRow title={t('platform.posters')} hint={t('platform.postersHint')} onPress={() => router.push('/platform/posters')} />}
        {!leads && <Muted>{t('platform.phaseOff')}</Muted>}
        {leads && !vendors && <Muted>{t('platform.vendorsOff')}</Muted>}
      </Card>
      {escalated > 0 && <Notice tone="red">{t('platform.escalated', { n: escalated })}</Notice>}
      {kitchen
        ? <Button title={t('platform.myKitchen')} variant="secondary" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
        : <Button title={t('platform.setUpKitchen')} variant="secondary" onPress={() => router.push('/onboarding')} />}
      {/* Without a kitchen there is no Account tab: language and log-out live here. */}
      {!kitchen && (
        <>
          <LanguagePicker />
          <Button title={t('account.signOut')} variant="secondary" busy={busy}
            onPress={async () => { setBusy(true); await signOut(); setBusy(false); }} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({ content: { padding: space(4), gap: space(3) } });
