import { useAuthActions } from "@convex-dev/auth/react";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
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

export function EmailLoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState<"signUp" | "signIn">("signIn");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signIn } = useAuthActions();

  const handleSubmit = async () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await signIn("password", { email, password, flow: step });
      console.log("result", result);
    } catch (error) {
      console.error(error);
      Alert.alert(
        "Error",
        step === "signIn"
          ? "Invalid email or password"
          : "Failed to create account. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <Pressable
        style={[styles.closeButton]}
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Close"
      >
        <MaterialIcons name="close" size={24} color="#fff" />
      </Pressable>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>
            {step === "signIn" ? "Sign In" : "Sign Up"}
          </Text>
          <Text style={styles.subtitle}>
            {step === "signIn"
              ? "Enter your email and password to continue"
              : "Create an account to get started"}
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

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PASSWORD</Text>
          <View style={styles.card}>
            <View style={styles.inputRow}>
              <MaterialIcons name="lock" size={22} color={PRIMARY} />
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor={MUTED}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                accessibilityRole="button"
                accessibilityLabel={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                <MaterialIcons
                  name={showPassword ? "visibility" : "visibility-off"}
                  size={22}
                  color={GRAY_ICON}
                />
              </Pressable>
            </View>
          </View>
        </View>

        {step === "signIn" && (
          <Pressable
            style={styles.forgotPasswordLink}
            onPress={() => router.push("/reset-password")}
            accessibilityRole="button"
            accessibilityLabel="Forgot password"
          >
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </Pressable>
        )}

        <View style={styles.buttonSection}>
          <Pressable
            style={({ pressed }) => [
              styles.loginButton,
              pressed && !isSubmitting && styles.loginButtonPressed,
              isSubmitting && styles.loginButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={isSubmitting}
            accessibilityRole="button"
            accessibilityLabel={step === "signIn" ? "Sign in" : "Sign up"}
          >
            <Text style={styles.loginButtonText}>
              {isSubmitting
                ? step === "signIn"
                  ? "Signing In..."
                  : "Creating Account..."
                : step === "signIn"
                  ? "Sign In"
                  : "Sign Up"}
            </Text>
          </Pressable>
        </View>

        <Pressable
          style={styles.toggleButton}
          onPress={() => setStep(step === "signIn" ? "signUp" : "signIn")}
          accessibilityRole="button"
          accessibilityLabel={
            step === "signIn" ? "Switch to sign up" : "Switch to sign in"
          }
        >
          <Text style={styles.toggleButtonText}>
            {step === "signIn"
              ? "Don't have an account? Sign Up"
              : "Already have an account? Sign In"}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_DARK,
  },
  closeButton: {
    position: "absolute",
    right: 16,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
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
    paddingTop: 48,
    paddingBottom: 32,
    gap: 8,
  },
  title: {
    fontSize: 28,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_400Regular",
    color: MUTED,
    marginTop: 8,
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
  forgotPasswordLink: {
    alignSelf: "flex-end",
    marginTop: 8,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontFamily: "PlusJakartaSans_600SemiBold",
    color: PRIMARY,
  },
  buttonSection: {
    paddingTop: 32,
    paddingBottom: 16,
  },
  loginButton: {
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
  loginButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: 0.5,
  },
  toggleButton: {
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleButtonText: {
    fontSize: 14,
    fontFamily: "PlusJakartaSans_500Medium",
    color: PRIMARY,
  },
});
