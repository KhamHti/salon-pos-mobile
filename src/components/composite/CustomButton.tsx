import React from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';

import { useAppPreferences } from '@/src/context/AppPreferencesContext';
import { Button, ButtonIcon, ButtonText } from '@/src/components/ui';

type CustomButtonProps = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  variant?: 'solid' | 'outline' | 'link';
  action?: 'primary' | 'secondary' | 'positive' | 'negative';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  fullWidth?: boolean;
  icon?: React.ElementType;
  iconPosition?: 'left' | 'right';
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
};

export function CustomButton({
  label,
  onPress,
  disabled = false,
  variant = 'solid',
  action = 'primary',
  size = 'md',
  style,
  textStyle,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  backgroundColor,
  textColor,
  borderColor,
}: CustomButtonProps) {
  const { colors } = useAppPreferences();
  const sizeStyle: ViewStyle =
    size === 'xs'
      ? { minHeight: 36, paddingHorizontal: 12 }
      : size === 'sm'
      ? { minHeight: 40, paddingHorizontal: 14 }
      : size === 'lg'
      ? { minHeight: 48, paddingHorizontal: 20 }
      : size === 'xl'
      ? { minHeight: 52, paddingHorizontal: 22 }
      : { minHeight: 44, paddingHorizontal: 16 };

  const buttonStyle: StyleProp<ViewStyle> = [
    fullWidth ? { width: '100%' } : undefined,
    sizeStyle,
    variant === 'solid'
      ? { backgroundColor: backgroundColor ?? colors.primary }
      : { backgroundColor: 'transparent', borderColor: borderColor ?? colors.border, borderWidth: 1 },
    style,
  ];

  const resolvedTextColor =
    textColor ??
    (variant === 'solid'
      ? colors.primaryText
      : action === 'negative'
      ? '#dc2626'
      : colors.text);

  return (
    <Button onPress={onPress} disabled={disabled} action={action} variant={variant} size={size} style={buttonStyle}>
      {icon && iconPosition === 'left' ? <ButtonIcon as={icon} /> : null}
      <ButtonText style={[{ color: resolvedTextColor, fontWeight: '700', textAlign: 'center', flexShrink: 1 }, textStyle]}>
        {label}
      </ButtonText>
      {icon && iconPosition === 'right' ? <ButtonIcon as={icon} /> : null}
    </Button>
  );
}
