import { useAuthActions } from "@convex-dev/auth/react";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PRIMARY = "#137fec";
const BG_DARK = "#101922";
const CARD_BG = "#1a2632";
const MUTED = "#9dabb9";

interface ResetPasswordScreenProps {
  initialEmail?: string;
}

export function ResetPasswordScreen({
  initialEmail,
}: ResetPasswordScreenProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState(initialEmail ?? "");
  const [isLoading, setIsLoading] = useState(false);
  const { signIn } = useAuthActions();

  const handleReset = async () => {
    setIsLoading(true);
    try {
      const result = await signIn("password", {
        email,
        flow: "reset",
      });
      console.log("result", result);
      router.push({
        pathname: "/verify-reset-code",
        params: { email },
      });
    } catch (error) {
      console.error("Failed to reset password", error);
      Alert.alert("Error", "Failed to reset password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={styles.topBar}>
        <Pressable
          style={styles.backBtn}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <MaterialIcons name="arrow-back-ios" size={20} color="#fff" />
        </Pressable>
        <Text style={styles.title}>Reset Password</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.subtitle}>
            Enter your email address and we&apos;ll send you a link to reset
            your password.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>EMAIL</Text>
          <View style={styles.card}>
            <View style={styles.inputRow}>
              <MaterialIcons name="mail" size={22} color={PRIMARY} />
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                placeholderTextColor={MUTED}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          </View>
        </View>

        <View style={styles.buttonSection}>
          <Pressable
            style={({ pressed }) => [
              styles.resetButton,
              pressed && !isLoading && styles.resetButtonPressed,
              isLoading && styles.resetButtonDisabled,
            ]}
            onPress={handleReset}
            disabled={isLoading}
            accessibilityRole="button"
            accessibilityLabel={
              isLoading ? "Sending reset link" : "Send reset link"
            }
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.resetButtonText}>Send Reset Link</Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_DARK,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "rgba(16, 25, 34, 0.9)",
  },
  backBtn: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    textAlign: "center",
    letterSpacing: -0.3,
    paddingRight: 48,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    maxWidth: 430,
    alignSelf: "center",
    width: "100%",
    paddingHorizontal: 16,
  },
  header: {
    paddingTop: 32,
    paddingBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_400Regular",
    color: MUTED,
    lineHeight: 24,
  },
  section: {
    paddingTop: 24,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: 1,
    opacity: 0.6,
    paddingHorizontal: 4,
    paddingBottom: 8,
  },
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    overflow: "hidden",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 16,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: "PlusJakartaSans_500Medium",
    color: "#fff",
    padding: 0,
  },
  buttonSection: {
    paddingTop: 32,
    paddingBottom: 16,
  },
  resetButton: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 9999,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  resetButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  resetButtonDisabled: {
    opacity: 0.7,
  },
  resetButtonText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: 0.5,
  },
});
