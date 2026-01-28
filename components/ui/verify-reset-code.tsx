import { useAuthActions } from "@convex-dev/auth/react";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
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
const GRAY_ICON = "#9ca3af";

export function VerifyResetCodeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signIn } = useAuthActions();
  const { email } = useLocalSearchParams<{ email?: string }>();

  const handleSubmit = async () => {
    if (newPassword !== confirmPassword) return;
    setIsLoading(true);
    try {
      const result = await signIn("password", {
        ...(email && { email }),
        password: newPassword,
        newPassword,
        code,
        flow: "reset-verification",
      });
      console.log("result", result);
      router.replace("/email-login");
    } catch (error) {
      console.error("Failed to reset password", error);
      Alert.alert("Error", "Failed to reset password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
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
            Enter the verification code sent to your email and create a new
            password.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>VERIFICATION CODE</Text>
          <View style={styles.card}>
            <View style={styles.inputRow}>
              <MaterialIcons name="vpn-key" size={22} color={PRIMARY} />
              <TextInput
                style={styles.input}
                value={code}
                onChangeText={setCode}
                placeholder="Enter verification code"
                placeholderTextColor={MUTED}
                keyboardType="number-pad"
                autoCapitalize="none"
                autoCorrect={false}
                maxLength={6}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>NEW PASSWORD</Text>
          <View style={styles.card}>
            <View style={styles.inputRow}>
              <MaterialIcons name="lock-outline" size={22} color={PRIMARY} />
              <TextInput
                style={styles.input}
                value={newPassword}
                onChangeText={setNewPassword}
                placeholder="Enter new password"
                placeholderTextColor={MUTED}
                secureTextEntry={!showNewPassword}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <Pressable
                onPress={() => setShowNewPassword(!showNewPassword)}
                accessibilityRole="button"
                accessibilityLabel={
                  showNewPassword ? "Hide password" : "Show password"
                }
              >
                <MaterialIcons
                  name={showNewPassword ? "visibility" : "visibility-off"}
                  size={22}
                  color={GRAY_ICON}
                />
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CONFIRM NEW PASSWORD</Text>
          <View style={styles.card}>
            <View style={styles.inputRow}>
              <MaterialIcons name="lock-outline" size={22} color={PRIMARY} />
              <TextInput
                style={styles.input}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirm new password"
                placeholderTextColor={MUTED}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <Pressable
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                accessibilityRole="button"
                accessibilityLabel={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                <MaterialIcons
                  name={showConfirmPassword ? "visibility" : "visibility-off"}
                  size={22}
                  color={GRAY_ICON}
                />
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.buttonSection}>
          <Pressable
            style={({ pressed }) => [
              styles.submitButton,
              pressed && !isLoading && styles.submitButtonPressed,
              isLoading && styles.submitButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={isLoading}
            accessibilityRole="button"
            accessibilityLabel={
              isLoading ? "Resetting password" : "Reset password"
            }
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.submitButtonText}>Reset Password</Text>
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
  submitButton: {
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
  submitButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: 0.5,
  },
});
