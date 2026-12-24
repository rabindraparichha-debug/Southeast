import { useCallback, useState } from 'react';
import { Alert, Linking, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { formatIstDateTime, formatPhone } from '@tiffin/core';
import { supabase } from '@/lib/supabase';
import { friendlyError } from '@/lib/errors';
import {
  VENDOR_STATUSES, VENDOR_TONE, sourceLabel, vendorStatusLabel, type VendorApplication, type VendorAppStatus,
} from '@/lib/platform';
import { Button, Card, Chip, ErrorText, Input, Muted } from '@/components/ui';
import { Notice, Pill } from '@/components/platform-ui';
import { colors, space } from '@/components/theme';
import { locale, t } from '@/i18n';

// Vendor applications (G2): kitchen owners who asked to join, with the web admin's actions. Approving
// a number lets it create a kitchen (D-131); approvals and withdrawals are in the admin log
// (admin_set_vendor_approval), showing a number is logged (admin_reveal_vendor_phone).
export default function Vendors() {
  const [status, setStatus] = useState<VendorAppStatus | undefined>();
  const [apps, setApps] = useState<VendorApplication[]>([]);
  const [approved, setApproved] = useState<Set<string>>(new Set());
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const [a, ok] = await Promise.all([
      supabase.rpc('admin_vendor_applications', { p_status: status }),
      supabase.from('vendor_applications').select('id').not('approved_at', 'is', null),
    ]);
    setLoading(false);
    if (a.error) return setError(friendlyError(a.error));
    setError('');
    setApps((Array.isArray(a.data) ? a.data : []) as unknown as VendorApplication[]);
    setApproved(new Set((ok.data ?? []).map((r) => r.id)));
  }, [status]);
  useFocusEffect(useCallback(() => void load(), [load]));

  return (
    <ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <Chip label={t('leads.all')} selected={!status} onPress={() => setStatus(undefined)} />
        {VENDOR_STATUSES.map((s) => <Chip key={s} label={vendorStatusLabel(s)} selected={status === s} onPress={() => setStatus(status === s ? undefined : s)} />)}
      </ScrollView>
      <ErrorText>{error}</ErrorText>
      {apps.length === 0 && !loading && <Muted>{t('vendors.none')}</Muted>}
      {apps.map((a) => <Application key={a.id} app={a} approved={approved.has(a.id)} onChanged={load} />)}
    </ScrollView>
  );
}

function Application({ app: a, approved, onChanged }: { app: VendorApplication; approved: boolean; onChanged: () => Promise<void> }) {
  const [phone, setPhone] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [msg, setMsg] = useState<{ tone: 'green' | 'red'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const list = a.checklist ?? [];
  const done = list.filter((i) => i.done).length;

  async function call(fn: () => PromiseLike<{ error: { message: string; code?: string } | null }>, ok: string) {
    setBusy(true);
    setMsg(null);
    const { error } = await fn();
    setBusy(false);
    if (error) return setMsg({ tone: 'red', text: friendlyError(error) });
    setMsg({ tone: 'green', text: ok });
    setText('');
    await onChanged();
  }

  async function reveal() {
    const { data, error } = await supabase.rpc('admin_reveal_vendor_phone', { p_id: a.id });
    if (error) return setMsg({ tone: 'red', text: friendlyError(error) });
    setPhone(data);
  }

  function approve(value: boolean) {
    const reason = text.trim();
    if (!value && !reason) return setMsg({ tone: 'red', text: t('vendors.reasonRequired') });
    const run = () => call(() => supabase.rpc('admin_set_vendor_approval', { p_id: a.id, p_approved: value, p_reason: reason || undefined }),
      value ? t('vendors.approvedDone') : t('vendors.withdrawn'));
    if (!value) return void run();
    Alert.alert(t('vendors.approve'), t('vendors.approveConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('vendors.approve'), onPress: () => void run() },
    ]);
  }

  function setStatus(next: VendorAppStatus, ok: string) {
    const run = () => call(() => supabase.rpc('admin_update_vendor_application', { p_id: a.id, p_status: next }), ok);
    if (next !== 'rejected') return void run();
    Alert.alert(t('vendors.reject'), t('vendors.rejectConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('vendors.reject'), style: 'destructive', onPress: () => void run() },
    ]);
  }

  function saveNote() {
    // Same format as the web admin: one dated line per note, appended.
    const stamp = new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short' });
    void call(() => supabase.rpc('admin_update_vendor_application', { p_id: a.id, p_notes: `${a.notes ? `${a.notes}\n` : ''}${stamp}: ${text.trim()}` }),
      t('vendors.noteSaved'));
  }

  const digits = phone?.replace(/\D/g, '') ?? '';
  return (
    <Card>
      <View style={styles.head}>
        <Text style={styles.name}>{a.name}</Text>
        <Pill label={vendorStatusLabel(a.status)} tone={VENDOR_TONE[a.status]} />
        {approved && <Pill label={t('vendors.approved')} tone="green" />}
      </View>
      {phone ? (
        <View style={styles.head}>
          <Text style={styles.value}>{formatPhone(phone)}</Text>
          <Chip label={`📞 ${t('lead.call')}`} selected={false} onPress={() => void Linking.openURL(`tel:${phone}`)} />
          {digits.length >= 10 && <Chip label={t('lead.whatsapp')} selected={false} onPress={() => void Linking.openURL(`https://wa.me/${digits}`)} />}
        </View>
      ) : (
        <View style={styles.head}>
          <Text style={styles.value}>{a.phone}</Text>
          <Chip label={t('lead.reveal')} selected={false} onPress={() => void reveal()} />
        </View>
      )}
      <Muted>{a.kitchen_name ?? t('vendors.noKitchenName')}{a.area ? ` · ${a.area}` : ''}</Muted>
      <Muted>
        {[a.subscribers_estimate != null ? t('vendors.customers', { n: a.subscribers_estimate }) : null,
          a.fssai_no ? t('vendors.fssai', { no: a.fssai_no }) : t('vendors.noFssai')].filter(Boolean).join(' · ')}
      </Muted>
      <Muted>
        {[`${sourceLabel(a.source)}${a.campaign ? ` / ${a.campaign}` : ''}`, t('vendors.applied', { date: formatIstDateTime(a.created_at, locale()) }),
          t('vendors.nudges', { n: a.nudges })].join(' · ')}
      </Muted>
      <Text style={a.demand_nearby ? styles.demand : styles.muted}>{t('vendors.demand', { n: a.demand_nearby })}</Text>
      {a.kitchen_id ? (
        <>
          <Muted>{t('vendors.setup', { done, total: list.length })}</Muted>
          {done < list.length && (
            <Muted>{t('vendors.missing', { items: list.filter((i) => !i.done).map((i) => t(`checklist.${i.key}`)).join(', ') })}</Muted>
          )}
        </>
      ) : <Muted>{t('vendors.notSignedUp')}</Muted>}
      {a.notes ? <Text style={styles.notes}>{a.notes}</Text> : null}

      {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}
      <Input value={text} onChangeText={setText} placeholder={t('vendors.reasonPlaceholder')} maxLength={500} multiline />
      <View style={styles.actions}>
        <Chip label={t('vendors.saveNote')} selected={false} onPress={() => (text.trim() && !busy ? saveNote() : undefined)} />
        {(a.status === 'new' || a.status === 'rejected') && (
          <Chip label={t('vendors.contacted')} selected={false} onPress={() => (busy ? undefined : setStatus('contacted', t('vendors.contactedDone')))} />
        )}
        {a.status !== 'rejected' && a.status !== 'live' && (
          <Chip label={t('vendors.reject')} selected={false} onPress={() => (busy ? undefined : setStatus('rejected', t('vendors.rejected')))} />
        )}
      </View>
      {/* A rejected application must be reopened (Mark contacted) before its number can be approved. */}
      {!(a.status === 'rejected' && !approved) && (
        approved
          ? <Button title={t('vendors.withdraw')} variant="secondary" disabled={busy} onPress={() => approve(false)} />
          : <Button title={t('vendors.approve')} disabled={busy} onPress={() => approve(true)} />
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  content: { padding: space(4), gap: space(3) },
  chips: { gap: space(2), paddingVertical: space(1) },
  head: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: space(2) },
  name: { fontSize: 16, fontWeight: '600', color: colors.ink },
  value: { fontSize: 15, color: colors.ink },
  demand: { fontSize: 14, fontWeight: '600', color: colors.jain },
  muted: { fontSize: 14, color: colors.muted },
  notes: { fontSize: 13, color: colors.inkSoft, backgroundColor: colors.bg, borderRadius: 8, padding: space(2) },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2) },
});
