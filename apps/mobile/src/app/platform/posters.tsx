import { useState } from 'react';
import { Linking, ScrollView, Share, StyleSheet, Text } from 'react-native';
import { campaignCode, hiTiffinText, posterLinkPath } from '@tiffin/core';
import { useFlags } from '@/lib/flags';
import { WEB_URL } from '@/lib/env';
import { Button, Card, ErrorText, Input, Label, Muted } from '@/components/ui';
import { Notice } from '@/components/platform-ui';
import { QrCode } from '@/components/qr-code';
import { colors, space } from '@/components/theme';
import { t } from '@/i18n';

// Campaign posters (G2, D-193). The QR holds the short link <site>/p/<code>; the website decides at
// scan time where it goes (WhatsApp "Hi TIFFIN <code>", else the lead form, else "starting soon"),
// so a printed poster keeps working when the phase switches change. The code is the lead's campaign.
export default function Posters() {
  const flags = useFlags();
  const [raw, setRaw] = useState('');
  const code = campaignCode(raw);
  if (!WEB_URL) return <ScrollView contentContainerStyle={styles.content}><Notice tone="amber">{t('posters.noWeb')}</Notice></ScrollView>;
  const link = code ? `${WEB_URL}${posterLinkPath(code)}` : null;
  const goes = flags.customer_whatsapp ? 'whatsapp' : flags.marketplace ? 'form' : 'none';

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Muted>{t('posters.help')}</Muted>
      <Label>{t('posters.code')}</Label>
      <Input value={raw} onChangeText={setRaw} autoCapitalize="none" autoCorrect={false} placeholder="kiit-hostel-3" maxLength={60} />
      <Muted>{t('posters.codeHint')}</Muted>
      {raw.trim() !== '' && !code && <ErrorText>{t('posters.invalid')}</ErrorText>}
      {code && link && (
        <Card>
          <Text style={styles.code}>{code}</Text>
          <QrCode value={link} size={260} />
          <Text style={styles.link} selectable>{link}</Text>
          <Notice tone={goes === 'none' ? 'amber' : 'gray'}>{t(`posters.sendsTo.${goes}`, { text: hiTiffinText(code) })}</Notice>
          <Button title={t('posters.share')} variant="secondary" onPress={() => void Share.share({ message: t('posters.shareText', { link }) })} />
          <Button title={t('posters.print')} onPress={() => void Linking.openURL(`${WEB_URL}/poster/hi/${code}`)} />
        </Card>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: space(4), gap: space(2) },
  code: { fontSize: 18, fontWeight: '700', color: colors.ink, textAlign: 'center' },
  link: { fontSize: 13, color: colors.inkSoft, textAlign: 'center' },
});
