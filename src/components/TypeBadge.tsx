import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { typography } from '../theme/typography';

interface TypeBadgeProps {
  label: string;
  isType: boolean; 
}

// Badge component to show Pokemon Types or Abilities
const TypeBadge: React.FC<TypeBadgeProps> = ({ label, isType }) => {
  const { colors } = useTheme();
  // Different color based on whether it is a Type or Ability
  const bgColor = isType ? colors.badgeType : colors.badgeAbility;
  const textColor = colors.text;
  const borderColor = colors.text;

  return (
    <View style={[styles.badge, { backgroundColor: bgColor, borderColor: borderColor }]}>
      <Text style={[styles.label, { color: textColor }]}>{label.toUpperCase()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6, 
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  label: {
    fontSize: 12,
    letterSpacing: 1,
    fontFamily: typography.fontFamilyBold,
  },
});

export default TypeBadge;
