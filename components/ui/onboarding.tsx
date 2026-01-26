import {
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    useFonts,
} from "@expo-google-fonts/plus-jakarta-sans";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PRIMARY = "#137fec";
const BG_DARK = "#101922";
const MUTED = "#9dabb9";
const GRAY_600 = "#4b5563";

export function Onboarding() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  if (!fontsLoaded) {
    return <View style={[styles.container, { paddingTop: insets.top }]} />;
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.center}>
        <View style={styles.logoBox}>
          <MaterialIcons name="insights" size={56} color="#fff" />
        </View>
        <Text style={styles.brand}>VIRAL FEEDS</Text>
        <View style={styles.line} />
      </View>
      <View style={styles.bottom}>
        <View style={styles.tagline}>
          <Text style={styles.taglineTitle}>Are you like everyone else?</Text>
          <Text style={styles.taglineSub}>Compare your perspective with the world.</Text>
        </View>
        <View style={styles.cta}>
          <Pressable
            style={({ pressed }) => [styles.ctaButton, pressed && styles.ctaButtonPressed]}
            onPress={() => router.replace("/feed")}
            accessibilityRole="button"
            accessibilityLabel="Get started"
          >
            <Text style={styles.ctaButtonText}>Get Started</Text>
          </Pressable>
          <Pressable
            style={styles.loginLink}
            onPress={() => router.push("/sign-up")}
            accessibilityRole="button"
            accessibilityLabel="Log in"
          >
            <Text style={styles.loginText}>
              Already have an account? <Text style={styles.loginHighlight}>Log in</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_DARK,
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  gradient: {
    alignItems: "center",
    justifyContent: "center",
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: "rgba(19, 127, 236, 0.15)",
  },
  topSpacer: {
    width: "100%",
    minHeight: 8,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 32,
  },
  logoBox: {
    width: 128,
    height: 128,
    borderRadius: 16,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 40,
    elevation: 12,
  },
  brand: {
    fontSize: 48,
    fontFamily: "PlusJakartaSans_800ExtraBold",
    color: "#fff",
    letterSpacing: -0.5,
  },
  line: {
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: PRIMARY,
  },
  bottom: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    gap: 24,
  },
  tagline: {
    paddingHorizontal: 16,
    alignItems: "center",
    gap: 8,
  },
  taglineTitle: {
    fontSize: 28,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    textAlign: "center",
    letterSpacing: -0.5,
  },
  taglineSub: {
    fontSize: 18,
    fontFamily: "PlusJakartaSans_400Regular",
    color: MUTED,
    textAlign: "center",
  },
  cta: {
    paddingHorizontal: 16,
    gap: 16,
  },
  ctaButton: {
    height: 56,
    borderRadius: 9999,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  ctaButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  ctaButtonText: {
    fontSize: 18,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: 0.5,
  },
  loginLink: {
    alignSelf: "center",
  },
  loginText: {
    fontSize: 14,
    fontFamily: "PlusJakartaSans_500Medium",
    color: MUTED,
  },
  loginHighlight: {
    fontFamily: "PlusJakartaSans_700Bold",
    color: PRIMARY,
    textDecorationLine: "underline",
  },
  dots: {
    position: "absolute",
    alignSelf: "center",
    flexDirection: "row",
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GRAY_600,
  },
  dotActive: {
    backgroundColor: PRIMARY,
  },
});
