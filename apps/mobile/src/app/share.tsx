import { useCallback, useState } from 'react';
import { Linking, RefreshControl, ScrollView, Share, StyleSheet, Text } from 'react-native';
import { Redirect, useFocusEffect } from 'expo-router';
import { googleReviewUrl, kitchenSharePath } from '@tiffin/core';
import type { KitchenStatus } from '@tiffin/db';
import { supabase } from '@/lib/supabase';
import { useKitchen } from '@/lib/session';
import { useFlags } from '@/lib/flags';
import { isLead } from '@/lib/roles';
import { friendlyError } from '@/lib/errors';
import { WEB_URL } from '@/lib/env';
import { Button, Card, ErrorText, Input, Label, Muted } from '@/components/ui';
import { Notice } from '@/components/platform-ui';
import { QrCode } from '@/components/qr-code';
import { colors, space } from '@/components/theme';
import { t } from '@/i18n';

type Kitchen = { name: string; slug: string; status: KitchenStatus; google_review_url: string | null };

// "Share your kitchen" (G2, D-193), for owners and managers: the kitchen's own link and QR code
// (/k/<slug>?via=own, so leads it brings are tagged as the kitchen's own, D-190), a printable poster,
// and the Google review link used by "Ask for a Google review" on a customer's page. The page itself
// exists only for listed kitchens while the marketplace is on.
export default function ShareKitchen() {
  const kitchen = useKitchen();
  const flags = useFlags();
  const owner = kitchen.role === 'owner'; // the review link is an owner-only setting (kitchens_update)
  const [k, setK] = useState<Kitchen | null>(null);
  const [review, setReview] = useState('');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error: e } = await supabase.from('kitchens').select('name, slug, status, google_review_url').eq('id', kitchen.kitchenId).maybeSingle();
    setLoading(false);
    if (e) return setError(friendlyError(e));
    setK(data);
    setReview(data?.google_review_url ?? '');
  }, [kitchen.kitchenId]);
  useFocusEffect(useCallback(() => void load(), [load]));

  async function saveReview(value: string | null) {
    setError('');
    setSaved('');
    const url = value === null ? null : googleReviewUrl(value);
    if (value !== null && !url) return setError(t('share.review.invalid'));
    setBusy(true);
    // RLS: only the kitchen's own owner can update it (the row is not touched for anyone else).
    const { data, error: e } = await supabase.from('kitchens').update({ google_review_url: url }).eq('id', kitchen.kitchenId).select('id');
    setBusy(false);
    if (e) return setError(friendlyError(e));
    if (!data?.length) return setError(t('share.review.ownerOnly'));
    setSaved(url ? t('share.review.saved') : t('share.review.removed'));
    await load();
  }

  if (!isLead(kitchen.role)) return <Redirect href="/" />;
  const live = flags.marketplace && k?.status === 'active';
  const link = k && WEB_URL ? `${WEB_URL}${kitchenSharePath(k.slug)}` : null;

  return (
    <ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
      keyboardShouldPersistTaps="handled">
      {k && (
        <Card>
          <Text style={styles.name}>{k.name}</Text>
          {!flags.marketplace ? <Notice>{t('share.marketplaceOff')}</Notice>
            : !live ? <Notice tone="amber">{t('share.notListed')}</Notice>
            : !link ? <Notice tone="amber">{t('share.noWeb')}</Notice>
            : (
              <>
                <Muted>{t('share.help')}</Muted>
                <Muted>{t('share.own')}</Muted>
                <QrCode value={link} size={260} />
                <Muted>{t('share.qrHint')}</Muted>
                <Text style={styles.link} selectable>{link}</Text>
                <Button title={t('share.link')} onPress={() => void Share.share({ message: t('share.message', { kitchen: k.name, link }) })} />
                <Button title={t('share.poster')} variant="secondary" onPress={() => void Linking.openURL(`${WEB_URL}/poster/k/${k.slug}`)} />
              </>
            )}
        </Card>
      )}

      {k && (
        <Card>
          <Label>{t('share.review.title')}</Label>
          <Muted>{t('share.review.help')}</Muted>
          {owner ? (
            <>
              <Input value={review} onChangeText={setReview} placeholder={t('share.review.placeholder')} autoCapitalize="none"
                autoCorrect={false} keyboardType="url" maxLength={320} />
              <Button title={t('share.review.save')} onPress={() => void saveReview(review)} busy={busy} disabled={!review.trim()} />
              {k.google_review_url && <Button title={t('share.review.remove')} variant="secondary" onPress={() => void saveReview(null)} />}
            </>
          ) : (
            <>
              <Text style={styles.link}>{k.google_review_url ?? t('share.review.none')}</Text>
              <Muted>{t('share.review.ownerOnly')}</Muted>
            </>
          )}
          {saved ? <Notice tone="green">{saved}</Notice> : null}
        </Card>
      )}
      <ErrorText>{error}</ErrorText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: space(4), gap: space(3) },
  name: { fontSize: 18, fontWeight: '700', color: colors.ink },
  link: { fontSize: 13, color: colors.inkSoft },
});
