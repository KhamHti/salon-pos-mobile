import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { CustomButton } from '../components/composite';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAuth } from '../context/AuthContext';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { ADMIN_EMAIL, ADMIN_PASSWORD } from '../store/authStore';
import { EyeIcon, EyeOffIcon, Icon } from '@/src/components/ui';

export function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { t, colors } = useAppPreferences();
  const { signIn } = useAuth();
  const router = useRouter();

  const onSubmit = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    const isEmailOk = normalizedEmail === ADMIN_EMAIL;
    const isPasswordOk = password === ADMIN_PASSWORD;

    if (!isEmailOk && !isPasswordOk) {
      Alert.alert('Login failed', 'Email wrong and password wrong.');
      return;
    }

    if (!isEmailOk) {
      Alert.alert('Login failed', 'Email wrong.');
      return;
    }

    if (!isPasswordOk) {
      Alert.alert('Login failed', 'Password wrong.');
      return;
    }

    setLoading(true);
    const ok = await signIn(normalizedEmail, password);
    setLoading(false);

    if (!ok) {
      Alert.alert(t('login.invalidTitle'), t('login.invalidBody'));
      return;
    }

    router.replace('/(tabs)');
  };

  return (
    <ScreenContainer centered>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}> 
        <Text style={[styles.title, { color: colors.text }]}>{t('login.title')}</Text>

        <TextInput
          placeholder={t('login.email')}
          placeholderTextColor={colors.mutedText}
          style={[styles.input, { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.text }]}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <View style={[styles.passwordWrap, { borderColor: colors.border, backgroundColor: colors.inputBackground }]}>
          <TextInput
            placeholder={t('login.password')}
            placeholderTextColor={colors.mutedText}
            style={[styles.passwordInput, { color: colors.text }]}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <Pressable onPress={() => setShowPassword((prev) => !prev)} style={styles.eyeButton}>
            <Icon as={showPassword ? EyeOffIcon : EyeIcon} size="md" style={{ color: colors.mutedText }} />
          </Pressable>
        </View>

        <CustomButton
          label={t('login.signIn')}
          onPress={() => void onSubmit()}
          disabled={loading}
          fullWidth
          style={styles.button}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  passwordWrap: {
    borderWidth: 1,
    borderRadius: 10,
    paddingLeft: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 10,
  },
  eyeButton: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  button: {
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 6,
  },
});
