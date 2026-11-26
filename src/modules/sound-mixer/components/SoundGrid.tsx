import React from 'react';
import { Text, View } from 'react-native';

import { colors } from '@/core/theme/colors';
import { SOUNDS } from '../constants/sounds';

/** Placeholder grid of ambient sounds. */
export function SoundGrid() {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
      {SOUNDS.map((sound) => (
        <View
          key={sound.id}
          style={{
            width: 100,
            paddingVertical: 20,
            alignItems: 'center',
            borderRadius: 16,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <Text style={{ color: colors.textPrimary }}>{sound.name}</Text>
          {sound.isPremium && (
            <Text style={{ color: colors.locked, fontSize: 11, marginTop: 4 }}>Locked</Text>
          )}
        </View>
      ))}
    </View>
  );
}
