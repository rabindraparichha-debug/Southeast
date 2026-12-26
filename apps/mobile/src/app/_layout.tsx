import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from '@/lib/session';
import { startRiderSync } from '@/lib/rider-store';
import { useReconnectSync } from '@/lib/use-reconnect-sync';
import { AppGuards } from '@/components/app-guards';
import { installGlobalErrorHandler } from '@/lib/monitor';
import { colors } from '@/components/theme';
import { loadLanguage, t, useLanguage } from '@/i18n';

SplashScreen.preventAutoHideAsync();
installGlobalErrorHandler();

function RootStack() {
  const { ready: authReady, session, kitchen, isAdmin, membershipsReady } = useAuth();
  // The language saved on this phone (D-130); screen titles below follow a change at once.
  useLanguage();
  const [langReady, setLangReady] = useState(false);
  useEffect(() => void loadLanguage().finally(() => setLangReady(true)), []);
  const ready = authReady && langReady;
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);
  const signedIn = Boolean(session);
  // Screens are picked once this sign-in's kitchens and admin role are known; until then the login
  // screen stays (otherwise a fresh sign-in would land on "Set up your kitchen" for a moment, and an
  // admin without a kitchen would stay there).
  const routed = signedIn && membershipsReady;
  // Where a screen that is not allowed sends you. Explicit, because Expo Router's own fallback takes
  // the first allowed route in file-name order ("onboarding" before "platform"), which would send an
  // admin without a kitchen to "Set up your kitchen".
  const home = !routed ? '/login' : kitchen ? '/' : isAdmin ? '/platform' : '/onboarding';
  // Queued rider actions sync from any screen (and when the app comes back to the front, or the
  // network comes back), not only while the Rider tab is open.
  useEffect(() => (signedIn ? startRiderSync() : undefined), [signedIn]);
  useReconnectSync(signedIn);
  if (!ready) return null;

  return (
    <Stack screenOptions={{ headerTintColor: colors.ink, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Protected guard={!routed} redirectTo={home}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={routed && Boolean(kitchen)} redirectTo={home}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="customer/new" options={{ title: t('customer.new'), presentation: 'modal' }} />
        <Stack.Screen name="customer/[id]" options={{ title: '' }} />
        <Stack.Screen name="sheet" options={{ title: '' }} />
        <Stack.Screen name="chat/[id]" options={{ title: '' }} />
        <Stack.Screen name="stop/[id]" options={{ title: '' }} />
        <Stack.Screen name="stock/purchase" options={{ title: t('stock.purchase.title'), presentation: 'modal' }} />
        <Stack.Screen name="stock/waste" options={{ title: t('stock.waste.title') }} />
        <Stack.Screen name="stock/count" options={{ title: t('stock.count.title') }} />
        <Stack.Screen name="money" options={{ title: t('tabs.money') }} />
        <Stack.Screen name="requests" options={{ title: t('lead.requests') }} />
        {/* Wave 3: listed here so they are unreachable signed out or before a kitchen is chosen. */}
        <Stack.Screen name="handover" options={{ title: t('handover.title') }} />
        <Stack.Screen name="notifications" options={{ title: t('notifications.title') }} />
        <Stack.Screen name="share" options={{ title: t('share.title') }} />
      </Stack.Protected>
      {/* G2 (D-193): the platform team's sales screens. Shown to platform admins only (every admin RPC
          checks again). An admin without a kitchen starts here (`home`), not on "Set up your kitchen"
          (still reachable from the platform home). */}
      <Stack.Protected guard={routed && isAdmin} redirectTo={home}>
        <Stack.Screen name="platform/index" options={{ title: t('platform.title') }} />
        <Stack.Screen name="platform/leads" options={{ title: t('platform.leads') }} />
        <Stack.Screen name="platform/lead/[id]" options={{ title: '' }} />
        <Stack.Screen name="platform/new-lead" options={{ title: t('platform.newLead'), presentation: 'modal' }} />
        <Stack.Screen name="platform/funnel" options={{ title: t('platform.funnel') }} />
        <Stack.Screen name="platform/vendors" options={{ title: t('platform.vendors') }} />
        <Stack.Screen name="platform/posters" options={{ title: t('platform.posters') }} />
      </Stack.Protected>
      <Stack.Protected guard={routed && !kitchen} redirectTo={home}>
        <Stack.Screen name="onboarding" options={{ title: t('onboarding.title') }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      {/* Minimum app version (after the rider queue is sent) and push alerts: wave 3. */}
      <AppGuards>
        <RootStack />
      </AppGuards>
    </AuthProvider>
  );
}
