import { useCallback, useState } from 'react';
import { Alert, Linking, RefreshControl, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { formatIstDateTime, formatPaise, formatPhone } from '@tiffin/core';
import { supabase } from '@/lib/supabase';
import { friendlyError } from '@/lib/errors';
import { WEB_URL } from '@/lib/env';
import {
  LEAD_TONE, PLACED, eventText, sourceLabel, statusLabel, type AdminLeadDetail, type LeadChoice, type LeadStatus, type NearbyKitchen,
} from '@/lib/platform';
import { Button, Card, Chip, DIET_LABEL, ErrorText, Input, Label, Muted } from '@/components/ui';
import { Fact, Notice, Pill } from '@/components/platform-ui';
import { colors, space } from '@/components/theme';
import { locale, t } from '@/i18n';

type Msg = { tone: 'green' | 'red'; text: string } | null;

// One lead (G2): the web admin's lead page on the phone. Showing the number is logged
// (admin_reveal_lead_phone writes audit_log and a lead event); placing a lead creates the
// kitchen's customer with a trial (admin_assign_lead → private.convert_lead) and tells the owner.
export default function LeadDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [l, setL] = useState<AdminLeadDetail | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [phone, setPhone] = useState<string | null>(null);
  const [msg, setMsg] = useState<Msg>(null);
  const [busy, setBusy] = useState(false);
  const [kitchen, setKitchen] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  const [assigned, setAssigned] = useState<LeadChoice | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error: e } = await supabase.rpc('admin_lead_detail', { p_lead: id });
    setLoading(false);
    if (e) return setError(friendlyError(e));
    setError('');
    setL((data as unknown as AdminLeadDetail | null) ?? null);
  }, [id]);
  useFocusEffect(useCallback(() => void load(), [load]));

  async function run(call: () => PromiseLike<{ data: unknown; error: { message: string; code?: string } | null }>, ok: string) {
    setBusy(true);
    setMsg(null);
    const { data, error: e } = await call();
    setBusy(false);
    if (e) {
      setMsg({ tone: 'red', text: e.message === 'no_plan' ? t('lead.noPlan') : friendlyError(e) });
      return null;
    }
    setMsg({ tone: 'green', text: ok });
    await load();
    return data ?? true;
  }

  async function reveal() {
    const { data, error: e } = await supabase.rpc('admin_reveal_lead_phone', { p_lead: id });
    if (e) return setMsg({ tone: 'red', text: friendlyError(e) });
    setPhone(data);
    await load(); // the reveal is on the timeline
  }

  function assign(k: NearbyKitchen) {
    Alert.alert(t('lead.assign', { kitchen: k.name }), t('lead.assignConfirm', { kitchen: k.name }), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('lead.assign', { kitchen: k.name }),
        onPress: async () => {
          const data = await run(() => supabase.rpc('admin_assign_lead', { p_lead: id, p_kitchen: k.kitchen_id }), t('lead.assigned', { kitchen: k.name }));
          if (data && typeof data === 'object') setAssigned(data as LeadChoice);
        },
      },
    ]);
  }

  function setStatus(status: LeadStatus, ok: string, why?: string) {
    void run(() => supabase.rpc('admin_set_lead_status', { p_lead: id, p_status: status, p_reason: why }), ok);
  }

  if (!l) {
    return (
      <ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}>
        <ErrorText>{error}</ErrorText>
      </ScrollView>
    );
  }

  const placed = Boolean(l.customer_id) || PLACED.includes(l.status);
  const listed = l.nearby.filter((k) => k.status === 'active');
  const chosen = listed.find((k) => k.kitchen_id === kitchen) ?? listed[0];
  const digits = phone?.replace(/\D/g, '') ?? '';

  return (
    <ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}>
      <Stack.Screen options={{ title: l.name || t('leads.noName') }} />
      <View style={styles.head}>
        <Pill label={statusLabel(l.status)} tone={LEAD_TONE[l.status]} />
        <Muted>{t('lead.created', { date: formatIstDateTime(l.created_at, locale()) })}{l.chosen_kitchen ? ` · ${l.chosen_kitchen}` : ''}</Muted>
      </View>
      {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}

      <Card>
        <Fact label={t('lead.phone')}>
          {phone ? (
            <View style={styles.phone}>
              <Text style={styles.value}>{formatPhone(phone)}</Text>
              <Chip label={`📞 ${t('lead.call')}`} selected={false} onPress={() => void Linking.openURL(`tel:${phone}`)} />
              {digits.length >= 10 && (
                <Chip label={t('lead.whatsapp')} selected={false} onPress={() => void Linking.openURL(`https://wa.me/${digits}`)} />
              )}
            </View>
          ) : (
            <View style={styles.phone}>
              <Text style={styles.value}>{l.phone}</Text>
              <Chip label={t('lead.reveal')} selected={false} onPress={() => void reveal()} />
            </View>
          )}
        </Fact>
        <Fact label={t('lead.source')}>{[sourceLabel(l.source), l.campaign].filter(Boolean).join(' · ')}</Fact>
        <Fact label={t('lead.area')}>{l.area ?? '—'}</Fact>
        <Fact label={t('lead.location')}>{l.lat != null && l.lng != null ? `${l.lat.toFixed(4)}, ${l.lng.toFixed(4)}` : t('lead.notShared')}</Fact>
        <Fact label={t('lead.address')}>{l.address_text ?? '—'}</Fact>
        <Fact label={t('lead.meals')}>{l.slots?.map((s) => t(`slot.${s}`)).join(' + ') ?? '—'}</Fact>
        <Fact label={t('lead.food')}>{l.diet ? DIET_LABEL[l.diet] : '—'}</Fact>
        <Fact label={t('lead.budget')}>{l.budget_per_meal_paise ? formatPaise(l.budget_per_meal_paise) : t('lead.noPreference')}</Fact>
        <Fact label={t('lead.start')}>{l.start_date ?? '—'}</Fact>
        <Fact label={t('lead.whatsappUpdates')}>{l.whatsapp_opt_in ? t('lead.yes') : t('lead.no')}</Fact>
        <Fact label={t('lead.consent')}>{l.consent_at ? formatIstDateTime(l.consent_at, locale()) : t('lead.notRecorded')}</Fact>
        <Fact label={t('lead.notes')}>{l.notes ?? '—'}</Fact>
        {l.status === 'lost' && <Fact label={t('lead.lostReason')}>{l.lost_reason ?? '—'}</Fact>}
      </Card>

      {assigned && (
        <Card>
          <Text style={styles.value}>{assigned.kitchen_name}</Text>
          <Muted>{t('lead.trial', { plan: assigned.plan_name, meals: assigned.trial_meals, amount: formatPaise(assigned.trial_amount_paise) })}</Muted>
          {WEB_URL && assigned.portal_token ? (
            <Button title={t('lead.sharePage')} variant="secondary" onPress={() => void Share.share({
              message: t('lead.pageMessage', { kitchen: assigned.kitchen_name, link: `${WEB_URL}/c/${assigned.portal_token}` }),
            })} />
          ) : null}
        </Card>
      )}

      <Card>
        <Label>{t('lead.actions')}</Label>
        {placed ? <Muted>{t('lead.placed')}</Muted> : (
          <>
            <Button title={t('lead.rematch')} variant="secondary" disabled={busy}
              onPress={() => void run(() => supabase.rpc('admin_match_lead', { p_lead: id }), t('lead.rematched'))} />
            <Label>{t('lead.assignPick')}</Label>
            {listed.length ? (
              <>
                <View style={styles.chips}>
                  {listed.map((k) => (
                    <Chip key={k.kitchen_id} selected={chosen?.kitchen_id === k.kitchen_id} onPress={() => setKitchen(k.kitchen_id)}
                      label={`${k.name} · ${t('lead.km', { km: k.distance_km })}${Number(k.distance_km) > Number(k.radius_km) ? ` (${t('lead.outside', { km: k.radius_km })})` : ''}`} />
                  ))}
                </View>
                {chosen && <Button title={t('lead.assign', { kitchen: chosen.name })} disabled={busy} onPress={() => assign(chosen)} />}
              </>
            ) : <Muted>{l.lat == null ? t('lead.noLocation') : t('lead.nearbyNone')}</Muted>}
            <View style={styles.chips}>
              {l.status !== 'waitlist' && <Chip label={t('lead.waitlist')} selected={false} onPress={() => setStatus('waitlist', t('lead.waitlisted'))} />}
              {l.status === 'lost' && <Chip label={t('lead.reopen')} selected={false} onPress={() => setStatus('new', t('lead.reopened'))} />}
            </View>
            {l.status !== 'lost' && (
              <>
                <Input value={reason} onChangeText={setReason} placeholder={t('lead.lostPlaceholder')} maxLength={200} />
                <Button title={t('lead.markLost')} variant="secondary" disabled={busy || !reason.trim()}
                  onPress={() => { setStatus('lost', t('lead.markedLost'), reason.trim()); setReason(''); }} />
              </>
            )}
          </>
        )}
      </Card>

      <Card>
        <Label>{t('lead.shortlist', { n: l.kitchens.length })}</Label>
        {l.kitchens.length ? l.kitchens.map((k) => (
          <View key={k.kitchen_id} style={styles.line}>
            <Text style={styles.value}>{k.name}{l.chosen_kitchen_id === k.kitchen_id ? ` · ${t('lead.picked')}` : ''}</Text>
            <Muted>{[k.area, t('lead.km', { km: Number(k.distance_km).toFixed(1) }), `${k.plan_name} · ${formatPaise(k.price_per_meal_paise)}`].filter(Boolean).join(' · ')}</Muted>
          </View>
        )) : <Muted>{t('lead.noShortlist')}</Muted>}
      </Card>

      <Card>
        <Label>{t('lead.nearby')}</Label>
        {l.nearby.length ? l.nearby.map((k) => (
          <View key={k.kitchen_id} style={styles.line}>
            <View style={styles.head}>
              <Text style={styles.value}>{k.name}</Text>
              <Pill label={t(`lead.kitchen.${k.status}`)} tone={k.status === 'active' ? 'green' : k.status === 'suspended' ? 'red' : 'gray'} />
            </View>
            <Muted>
              {t('lead.km', { km: k.distance_km })}
              {Number(k.distance_km) > Number(k.radius_km) ? ` · ${t('lead.outside', { km: k.radius_km })}` : ''}
            </Muted>
          </View>
        )) : <Muted>{l.lat == null ? t('lead.noLocation') : t('lead.nearbyNone')}</Muted>}
      </Card>

      <Card>
        <Label>{t('lead.timeline')}</Label>
        {l.events.map((e, i) => (
          <View key={i} style={styles.line}>
            <Text style={styles.event}>{eventText(e)}</Text>
            <Muted>{formatIstDateTime(e.at, locale())}</Muted>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: space(4), gap: space(3) },
  head: { flexDirection: 'row', alignItems: 'center', gap: space(2), flexWrap: 'wrap' },
  phone: { flexDirection: 'row', alignItems: 'center', gap: space(2), flexWrap: 'wrap' },
  value: { fontSize: 15, fontWeight: '600', color: colors.ink },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2) },
  line: { gap: 2, paddingVertical: space(1) },
  event: { fontSize: 14, color: colors.ink },
});
