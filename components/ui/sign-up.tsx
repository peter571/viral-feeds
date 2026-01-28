import { useAuthActions } from "@convex-dev/auth/react";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import { makeRedirectUri } from "expo-auth-session";
import { useRouter } from "expo-router";
import { openAuthSessionAsync } from "expo-web-browser";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const redirectTo = makeRedirectUri();

const PRIMARY = "#137fec";
const BG_DARK = "#101922";

const GOOGLE_LOGO_URI =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAT5OTjrZQsVfuEA8LqS_ESyxCoVy_yU2RitoHmrcbw8lAG63t1y44E4eGPnmyiO0ksdWWhIysssUFZSF523mvrXFMVITAOSSNTKl57llBVnmBhwqx8-mG_yVW5UrN7SePnICYGjbgpGst7_qciWzG3b7U_tKKBC2-2u2SRhrcCu7DbKDCyaNssRd2u4DRHWOUsAgNhoah7MxSwa-Hkg1do7znze4-0yHcegzbv6C616ZENANuIuien8CIbvoh5ZHctChsUqh7Pmcw";

export function SignUpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signIn } = useAuthActions();

  const handleAppleSignIn = async () => {
    try {
      const { redirect } = await signIn("apple", { redirectTo });
      if (Platform.OS === "web") {
        return;
      }
      const result = await openAuthSessionAsync(
        redirect!.toString(),
        redirectTo,
      );
      if (result.type === "success") {
        const { url } = result;
        const code = new URL(url).searchParams.get("code")!;
        await signIn("apple", { code });
      }
    } catch (error) {
      console.error("Failed to sign in with Apple", error);
      Alert.alert("Error", "Failed to sign in with Apple. Please try again.");
    }
  };

  const handleGoogleSignIn = async () => {
    const { redirect } = await signIn("google", { redirectTo });
    if (Platform.OS === "web") {
      return;
    }
    const result = await openAuthSessionAsync(redirect!.toString(), redirectTo);
    if (result.type === "success") {
      const { url } = result;
      const code = new URL(url).searchParams.get("code")!;
      await signIn("google", { code });
    }
  };

  const handleEmailSignIn = () => {
    router.push("/email-login");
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
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.logoBox}>
            <MaterialIcons name="thumbs-up-down" size={32} color="#fff" />
          </View>
          <Text style={styles.brandName}>VIRAL FEEDS</Text>
        </View>

        <View style={styles.mainContent}>
          <View style={styles.textSection}>
            <Text style={styles.heading}>
              Save your stats and track your history
            </Text>
            <Text style={styles.description}>
              Join the majority and compare your opinions with the world in
              real-time.
            </Text>
          </View>

          <View style={styles.authOptions}>
            <Pressable
              style={({ pressed }) => [
                styles.authButton,
                styles.appleButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleAppleSignIn}
              accessibilityRole="button"
              accessibilityLabel="Continue with Apple"
            >
              <MaterialIcons name="apple" size={24} color="black" />
              <Text style={styles.appleButtonText}>Continue with Apple</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.authButton,
                styles.googleButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleGoogleSignIn}
              accessibilityRole="button"
              accessibilityLabel="Continue with Google"
            >
              <AntDesign name="google" size={24} color="#fff" />
              <Text style={styles.googleButtonText}>Continue with Google</Text>
            </Pressable>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.authButton,
                styles.emailButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleEmailSignIn}
              accessibilityRole="button"
              accessibilityLabel="Continue with Email"
            >
              <MaterialIcons name="mail" size={24} color="#fff" />
              <Text style={styles.emailButtonText}>Continue with Email</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By continuing, you agree to our{" "}
            <Text style={styles.footerLink}>Terms of Service</Text> and{" "}
            <Text style={styles.footerLink}>Privacy Policy</Text>
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_DARK,
    paddingHorizontal: 16,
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: "space-between",
    paddingTop: 48,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  brandName: {
    fontSize: 30,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: -0.5,
  },
  mainContent: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  textSection: {
    alignItems: "center",
    marginBottom: 48,
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 28,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    textAlign: "center",
    lineHeight: 32,
    letterSpacing: -0.5,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  description: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_400Regular",
    color: "#94a3b8",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 32,
  },
  authOptions: {
    width: "100%",
    maxWidth: 400,
    gap: 16,
    paddingHorizontal: 16,
  },
  authButton: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9999,
    paddingHorizontal: 24,
    gap: 12,
  },
  appleButton: {
    backgroundColor: "#fff",
  },
  googleButton: {
    backgroundColor: "#1e293b",
    borderWidth: 1,
    borderColor: "#334155",
  },
  emailButton: {
    backgroundColor: PRIMARY,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  appleButtonText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#000",
  },
  googleButtonText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
  },
  emailButtonText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
  },
  googleLogo: {
    width: 20,
    height: 20,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginVertical: 8,
    paddingHorizontal: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#334155",
  },
  dividerText: {
    fontSize: 12,
    fontFamily: "PlusJakartaSans_600SemiBold",
    color: "#94a3b8",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  footer: {
    alignItems: "center",
    marginTop: 32,
    paddingHorizontal: 24,
    gap: 8,
  },
  footerText: {
    fontSize: 14,
    fontFamily: "PlusJakartaSans_400Regular",
    color: "#64748b",
    textAlign: "center",
    lineHeight: 20,
  },
  footerLink: {
    textDecorationLine: "underline",
    textDecorationColor: "#94a3b8",
  },
  progressBar: {
    width: 128,
    height: 6,
    borderRadius: 9999,
    backgroundColor: "#334155",
    marginTop: 24,
  },
});
