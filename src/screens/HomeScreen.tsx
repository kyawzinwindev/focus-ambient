import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '@/core/theme/colors';
import { BottomBannerAd } from '@/modules/monetization';
import { SoundGrid } from '@/modules/sound-mixer';
import { TimerRing, useTimer } from '@/modules/timer';

export function HomeScreen() {
  const { progress } = useTimer();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'space-evenly', padding: 24 }}
      >
        <TimerRing progress={progress} />
        <SoundGrid />
      </ScrollView>
      <View style={{ alignItems: 'center' }}>
        <BottomBannerAd />
      </View>
    </SafeAreaView>
  );
}
