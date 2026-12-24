import { useCallback, useState } from 'react';
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { SLOT_LABEL, addDays, formatPhone, formatServiceDate, istDate, whatsappLink } from '@tiffin/core';
import type { ChangeResult, ChangeType, MealSlot, View as DbView } from '@tiffin/db';
import { supabase } from '@/lib/supabase';
import { useKitchen } from '@/lib/session';
import { canReadMoney, isLead } from '@/lib/roles';
import { isFullPhone } from '@/lib/money';
import { friendlyError } from '@/lib/errors';
import { Button, Card, Chip, DIET_COLOR, DIET_LABEL, ErrorText, Label, Muted } from '@/components/ui';
import { CustomerExtras } from '@/components/customer-extras';
import { MoneyPanel } from '@/components/money-panel';
import { SubscriptionsCard } from '@/components/subscriptions-card';
import { LockedMealsCard } from '@/components/locked-meals';
import { AddressCard } from '@/components/address-card';
import { StaleScreen } from '@/components/offline-banner';
import { failedLoad, type Stale } from '@/lib/cached-fetch';
import { colors, radius, space } from '@/components/theme';
import { t } from '@/i18n';

type Meal = { id: string; subscription_id: string; service_date: string; slot: MealSlot; qty: number; status: string; charged: boolean; charge_waived?: boolean; skip_reason: string | null; locked_at: string | null };
type Sub = { id: string; status: string; plan: { name: string; price_per_meal_paise: number } | null };
type Pending = { label: string; type: ChangeType; subscriptionId: string; from: string; to?: string; slot?: MealSlot; preview: ChangeResult };
type Sibling = { id: string; name: string };

export default function CustomerDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const kitchen = useKitchen();
  const isOwner = isLead(kitchen.role); // owner or manager (D-156): customer changes, money, full phones
  const accountant = kitchen.role === 'accountant'; // money only: no meals, addresses or notes
  const [c, setC] = useState<DbView<'customers_v'> | null>(null);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [subs, setSubs] = useState<Sub[]>([]);
  const [siblings, setSiblings] = useState<Sibling[]>([]);
  const [pending, setPending] = useState<Pending | null>(null);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<Stale | null>(null); // e.g. opened offline from the saved list
  const [reviewUrl, setReviewUrl] = useState<string | null>(null); // the kitchen's Google review link (G2)
  const today = istDate();

  const load = useCallback(async () => {
    const [cust, orders, s] = await Promise.all([
      supabase.from('customers_v').select('*').eq('id', id).eq('kitchen_id', kitchen.kitchenId).maybeSingle(),
      accountant ? Promise.resolve({ data: [] }) :
      supabase.from('meal_orders').select('id, subscription_id, service_date, slot, qty, status, charged, charge_waived, skip_reason, locked_at')
        .eq('customer_id', id).gte('service_date', today).lte('service_date', addDays(today, 7)).order('service_date').order('slot'),
      isOwner ? supabase.from('subscriptions').select('id, status, plan:plans(name, price_per_meal_paise)').eq('customer_id', id).in('status', ['active', 'low_balance', 'paused', 'suspended', 'trial'])
              : Promise.resolve({ data: [] }),
    ]);
    setC(cust.data);
    setFailed(failedLoad(cust.error));
    if (isOwner) {
      const { data: k } = await supabase.from('kitchens').select('google_review_url').eq('id', kitchen.kitchenId).maybeSingle();
      setReviewUrl(k?.google_review_url ?? null);
    }
    setMeals((orders.data ?? []) as Meal[]);
    setSubs((s.data ?? []) as Sub[]);
    // D-118: other customers on the same phone (siblings, a family phone). Full numbers: owner and manager.
    const phone = cust.data?.phone;
    if (isOwner && isFullPhone(phone)) {
      const { data } = await supabase.rpc('search_customers', { p_kitchen: kitchen.kitchenId, p_q: phone, p_limit: 20 });
      setSiblings(((data ?? []) as { id: string | null; name: string | null }[])
        .filter((r) => r.id && r.id !== id).map((r) => ({ id: r.id!, name: r.name ?? '' })));
    } else {
      setSiblings([]);
    }
  }, [id, kitchen.kitchenId, isOwner, accountant, today]);

  useFocusEffect(useCallback(() => void load(), [load]));

  async function propose(label: string, type: ChangeType, subscriptionId: string, from: string, to?: string, slot?: MealSlot) {
    setError('');
    setSaved('');
    setBusy(true);
    const { data, error } = await supabase.rpc('request_schedule_change', {
      p_subscription: subscriptionId, p_type: type, p_from: from, p_to: to, p_slot: slot, p_dry_run: true,
    });
    setBusy(false);
    if (error) return setError(friendlyError(error));
    setPending({ label, type, subscriptionId, from, to, slot, preview: data as unknown as ChangeResult });
  }

  async function confirm() {
    if (!pending) return;
    setBusy(true);
    const { error } = await supabase.rpc('request_schedule_change', {
      p_subscription: pending.subscriptionId, p_type: pending.type, p_from: pending.from, p_to: pending.to, p_slot: pending.slot,
    });
    setBusy(false);
    if (error) return setError(friendlyError(error));
    setSaved(`${pending.label} · ${t('actions.saved')}`);
    setPending(null);
    await load();
  }

  if (!c) return failed ? <StaleScreen stale={failed} onRetry={load} /> : null;
  const canCall = isOwner && c.phone && !c.phone.includes('•');

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: c.name ?? '' }} />
      <Card>
        <Text style={styles.name}>{c.name}</Text>
        <Muted>{formatPhone(c.phone)}</Muted>
        {c.diet && <Text style={{ fontSize: 14, color: DIET_COLOR[c.diet], fontWeight: '600' }}>{DIET_LABEL[c.diet]}</Text>}
        <Muted>{[c.line1, c.landmark, c.area].filter(Boolean).join(', ')}</Muted>
        {siblings.length > 0 && (
          <View style={styles.siblings}>
            <Muted>{t('customer.samePhone')}</Muted>
            {siblings.map((x) => (
              <Chip key={x.id} label={x.name} selected={false} onPress={() => router.push({ pathname: '/customer/[id]', params: { id: x.id } })} />
            ))}
          </View>
        )}
        {canCall && <Button title={`📞 ${t('customer.call')}`} onPress={() => Linking.openURL(`tel:${c.phone}`)} variant="secondary" />}
        {/* G2: from the owner's own WhatsApp (nothing is sent by the platform, so it works in Phase 1). */}
        {canCall && reviewUrl && (
          <Button title={`⭐ ${t('customer.askReview')}`} variant="secondary" onPress={() => {
            const url = whatsappLink(c.phone, t('customer.reviewMessage', { name: c.name ?? '', kitchen: kitchen.kitchenName, link: reviewUrl }));
            if (url) void Linking.openURL(url);
          }} />
        )}
      </Card>
      {/* Status badges, upcoming holds with Undo, cancel and reactivate (reloads with the meals below). */}
      {isOwner && <SubscriptionsCard customerId={id} kitchenId={kitchen.kitchenId} version={meals} onChanged={load} />}

      {canReadMoney(kitchen.role) && c.billing_mode && (
        <MoneyPanel
          customerId={id} kitchenId={kitchen.kitchenId} kitchenName={kitchen.kitchenName} role={kitchen.role}
          name={c.name ?? ''} phone={c.phone} billingMode={c.billing_mode} version={meals} onChanged={load}
        />
      )}

      {isOwner && subs.filter((s) => s.status !== 'trial' && s.status !== 'suspended').map((s) => {
        const mine = meals.filter((m) => m.subscription_id === s.id);
        const next = mine.find((m) => m.status === 'scheduled' && !m.locked_at);
        const openDays = [...new Set(mine.filter((m) => !m.locked_at && m.status === 'scheduled').map((m) => m.service_date))].slice(0, 2);
        const firstPaused = mine.find((m) => m.status === 'skipped' && !m.locked_at);
        const from = next?.service_date ?? addDays(today, 1);
        return (
          <Card key={s.id}>
            <Label>{t('actions.title')} · {s.plan?.name}</Label>
            {!pending && (
              <View style={styles.chips}>
                {next && <Chip label={t('actions.skipNext')} selected={false} onPress={() => propose(t('actions.skipNext'), 'skip', s.id, next.service_date, next.service_date, next.slot)} />}
                {openDays.map((d) => (
                  <Chip key={d} label={t('actions.skipDay', { date: formatServiceDate(d) })} selected={false} onPress={() => propose(t('actions.skipDay', { date: formatServiceDate(d) }), 'skip', s.id, d, d)} />
                ))}
                {s.status !== 'paused' && (
                  <>
                    <Chip label={t('actions.pause3')} selected={false} onPress={() => propose(t('actions.pause3'), 'pause', s.id, from, addDays(from, 2))} />
                    <Chip label={t('actions.pause7')} selected={false} onPress={() => propose(t('actions.pause7'), 'pause', s.id, from, addDays(from, 6))} />
                    <Chip label={t('actions.pauseOpen')} selected={false} onPress={() => propose(t('actions.pauseOpen'), 'pause', s.id, from)} />
                  </>
                )}
                {firstPaused && (
                  <Chip label={t('actions.resume')} selected={false} onPress={() => propose(t('actions.resume'), 'resume', s.id, firstPaused.service_date)} />
                )}
              </View>
            )}
            {pending?.subscriptionId === s.id && (
              <View style={styles.confirm}>
                <Text style={styles.confirmTitle}>{pending.label}</Text>
                <Muted>
                  {pending.preview.affected.length
                    ? t('actions.affects', { meals: pending.preview.affected.slice(0, 4).map((a) => `${formatServiceDate(a.date)} ${SLOT_LABEL[a.slot]}`).join(', ') + (pending.preview.affected.length > 4 ? '…' : '') })
                    : t('actions.noneAffected')}
                </Muted>
                {pending.preview.affected.some((a) => a.charged) && (
                  <Text style={styles.warn}>{t('actions.charged', { n: pending.preview.affected.filter((a) => a.charged).length })}</Text>
                )}
                <Button title={t('actions.confirm')} onPress={confirm} busy={busy} />
                <Button title={t('actions.back')} onPress={() => setPending(null)} variant="secondary" />
              </View>
            )}
          </Card>
        );
      })}
      {saved ? <Text style={styles.saved}>✓ {saved}</Text> : null}
      <ErrorText>{error}</ErrorText>
      {isOwner && <LockedMealsCard customerId={id} version={meals} onChanged={load} />}

      {!accountant && <Card>
        <Label>{t('meals.title')}</Label>
        {meals.length === 0 && <Muted>{t('meals.none')}</Muted>}
        {meals.map((m) => (
          <View key={m.id} style={styles.meal}>
            <Text style={styles.mealDate}>{formatServiceDate(m.service_date)} · {SLOT_LABEL[m.slot]}{m.qty > 1 ? ` ×${m.qty}` : ''}</Text>
            <Text style={[styles.mealStatus, m.status === 'skipped' && { color: m.charged && !m.charge_waived ? '#B45309' : colors.muted }]}>
              {m.status === 'skipped'
                ? m.charged ? (m.charge_waived ? t('meals.lateSkipWaived') : t('meals.lateSkip')) : m.skip_reason === 'pause' ? t('meals.paused') : t('meals.skipped')
                : m.locked_at ? t('meals.locked') : t('meals.scheduled')}
            </Text>
          </View>
        ))}
      </Card>}

      {kitchen.role !== 'rider' && !accountant && <AddressCard customerId={id} kitchenId={kitchen.kitchenId} isOwner={isOwner} version={meals} onChanged={load} />}

      {kitchen.role !== 'rider' && !accountant && <CustomerExtras customerId={id} kitchenId={kitchen.kitchenId} isOwner={isOwner} />}

      {c.notes && !accountant ? (
        <Card>
          <Label>{t('customer.notes')}</Label>
          <Text style={{ color: colors.inkSoft }}>{c.notes}</Text>
        </Card>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: space(4), gap: space(3) },
  name: { fontSize: 20, fontWeight: '600', color: colors.ink },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2) },
  confirm: { gap: space(2), backgroundColor: colors.brandSoft, padding: space(3), borderRadius: radius },
  confirmTitle: { fontSize: 16, fontWeight: '600', color: colors.ink },
  warn: { color: '#B45309', fontWeight: '600' },
  saved: { color: colors.veg, fontWeight: '600' },
  siblings: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space(2) },
  meal: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: space(2), borderTopWidth: 1, borderTopColor: colors.line },
  mealDate: { color: colors.inkSoft },
  mealStatus: { color: colors.veg, fontWeight: '500' },
});
