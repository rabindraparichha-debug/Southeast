import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import { router } from 'expo-router';
import { campaignCode, isIsoDate, normalizePhone, rupeesToPaise } from '@tiffin/core';
import type { DietType, MealSlot } from '@tiffin/db';
import { supabase } from '@/lib/supabase';
import { friendlyError } from '@/lib/errors';
import { LEAD_SOURCES, sourceLabel, type LeadSource } from '@/lib/platform';
import { Button, Chip, DIET_LABEL, ErrorText, Input, Label, Muted } from '@/components/ui';
import { colors, space } from '@/components/theme';
import { t } from '@/i18n';

const MEALS: Record<'lunch' | 'dinner' | 'both', MealSlot[]> = { lunch: ['lunch'], dinner: ['dinner'], both: ['lunch', 'dinner'] };
const DIETS: DietType[] = ['veg', 'nonveg', 'jain'];

// A lead from a phone call or a walk-in (G2): what the caller said, saved with admin_create_lead,
// which runs matching straight away. Same rules as the web form.
export default function NewLead() {
  const [areas, setAreas] = useState<string[]>([]);
  const [f, setF] = useState({
    name: '', phone: '', source: 'call' as LeadSource, campaign: '', area: '', meals: 'lunch' as keyof typeof MEALS,
    diet: 'veg' as DietType, budget: '', start: '', whatsapp: true, notes: '',
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void supabase.rpc('list_areas').then(({ data }) => setAreas(Array.isArray(data) ? (data as string[]) : []));
  }, []);

  async function save() {
    setError('');
    if (f.name.trim().length < 1) return setError(t('newLead.badName'));
    const phone = normalizePhone(f.phone);
    if (!phone) return setError(t('errors.invalid_phone'));
    const budget = f.budget.trim() ? rupeesToPaise(f.budget) : null;
    if (f.budget.trim() && (budget == null || budget < 1000 || budget > 100000)) return setError(t('newLead.badBudget'));
    if (f.start.trim() && !isIsoDate(f.start.trim())) return setError(t('newLead.badStart'));
    const campaign = f.campaign.trim() ? campaignCode(f.campaign) : null;
    if (f.campaign.trim() && !campaign) return setError(t('newLead.badCampaign'));
    setBusy(true);
    const { data, error: e } = await supabase.rpc('admin_create_lead', {
      p_name: f.name.trim(), p_phone: phone, p_source: f.source, p_campaign: campaign ?? undefined, p_area: f.area || undefined,
      p_slots: MEALS[f.meals], p_diet: f.diet, p_budget_paise: budget ?? undefined, p_start: f.start.trim() || undefined,
      p_whatsapp_opt_in: f.whatsapp, p_notes: f.notes.trim() || undefined,
    });
    setBusy(false);
    if (e) return setError(friendlyError(e));
    router.replace({ pathname: '/platform/lead/[id]', params: { id: (data as { lead_id: string }).lead_id } });
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Label>{t('newLead.name')}</Label>
      <Input value={f.name} onChangeText={(name) => setF({ ...f, name })} maxLength={80} />
      <Label>{t('newLead.phone')}</Label>
      <Input value={f.phone} onChangeText={(phone) => setF({ ...f, phone })} keyboardType="phone-pad" placeholder="98765 43210" />
      <Label>{t('newLead.source')}</Label>
      <View style={styles.chips}>
        {LEAD_SOURCES.map((s) => <Chip key={s} label={sourceLabel(s)} selected={f.source === s} onPress={() => setF({ ...f, source: s })} />)}
      </View>
      <Label>{t('newLead.campaign')}</Label>
      <Input value={f.campaign} onChangeText={(campaign) => setF({ ...f, campaign })} autoCapitalize="none" maxLength={60} placeholder="kiit-hostel-3" />
      <Label>{t('newLead.area')}</Label>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <Chip label={t('newLead.areaUnknown')} selected={!f.area} onPress={() => setF({ ...f, area: '' })} />
        {areas.map((a) => <Chip key={a} label={a} selected={f.area === a} onPress={() => setF({ ...f, area: a })} />)}
      </ScrollView>
      <Label>{t('newLead.meals')}</Label>
      <View style={styles.chips}>
        <Chip label={t('slot.lunch')} selected={f.meals === 'lunch'} onPress={() => setF({ ...f, meals: 'lunch' })} />
        <Chip label={t('slot.dinner')} selected={f.meals === 'dinner'} onPress={() => setF({ ...f, meals: 'dinner' })} />
        <Chip label={t('newLead.both')} selected={f.meals === 'both'} onPress={() => setF({ ...f, meals: 'both' })} />
      </View>
      <Label>{t('newLead.food')}</Label>
      <View style={styles.chips}>
        {DIETS.map((d) => <Chip key={d} label={DIET_LABEL[d]} selected={f.diet === d} onPress={() => setF({ ...f, diet: d })} />)}
      </View>
      <Label>{t('newLead.budget')}</Label>
      <Input value={f.budget} onChangeText={(budget) => setF({ ...f, budget })} keyboardType="decimal-pad" placeholder="70" />
      <Label>{t('newLead.start')}</Label>
      <Input value={f.start} onChangeText={(start) => setF({ ...f, start })} placeholder="2027-01-05" autoCapitalize="none" />
      <Label>{t('newLead.notes')}</Label>
      <Input value={f.notes} onChangeText={(notes) => setF({ ...f, notes })} multiline maxLength={500} />
      <View style={styles.switch}>
        <Switch value={f.whatsapp} onValueChange={(whatsapp) => setF({ ...f, whatsapp })} trackColor={{ true: colors.brand }} />
        <Label>{t('newLead.whatsapp')}</Label>
      </View>
      <Muted>{t('newLead.consentHint')}</Muted>
      <ErrorText>{error}</ErrorText>
      <Button title={t('newLead.save')} onPress={() => void save()} busy={busy} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: space(4), gap: space(2) },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2) },
  row: { gap: space(2), paddingVertical: space(1) },
  switch: { flexDirection: 'row', alignItems: 'center', gap: space(2), marginTop: space(1) },
});
