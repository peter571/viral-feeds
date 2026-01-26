import { MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PRIMARY = "#137fec";
const BG_DARK = "#101922";

export function ResultScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.mobileContainer}>
        <View style={styles.topBar}>
          <Pressable
            style={styles.iconButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <MaterialIcons name="arrow-back-ios" size={24} color="#fff" />
          </Pressable>
          <Text style={styles.topBarTitle}>Result</Text>
          <View style={styles.iconButton} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: 140 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headlineSection}>
            <View style={styles.votedBadge}>
              <MaterialIcons name="check-circle" size={16} color={PRIMARY} />
              <Text style={styles.votedText}>VOTED</Text>
            </View>
            <Text style={styles.headline}>You are in the MAJORITY</Text>
            <Text style={styles.subheadline}>Great minds think alike</Text>
          </View>

          <View style={styles.gap} />

          <View style={styles.statsGrid}>
            <View style={styles.statCardPrimary}>
              <View style={styles.statCardHeader}>
                <Text style={styles.statCardLabelPrimary}>Your Vote: Option A</Text>
                <MaterialIcons name="how-to-reg" size={24} color="#fff" />
              </View>
              <Text style={styles.statCardValuePrimary}>73%</Text>
            </View>
            <View style={styles.statCardSecondary}>
              <View style={styles.statCardHeader}>
                <Text style={styles.statCardLabelSecondary}>Option B</Text>
              </View>
              <Text style={styles.statCardValueSecondary}>27%</Text>
            </View>
          </View>

          <View style={styles.progressSection}>
            <View style={styles.progressCard}>
              <View style={styles.progressHeader}>
                <View>
                  <Text style={styles.progressLabel}>MAJORITY ALIGNMENT</Text>
                  <Text style={styles.progressTitle}>Consensus Reached</Text>
                </View>
                <Text style={styles.progressPercentage}>73%</Text>
              </View>
              <View style={styles.progressBarContainer}>
                <View style={[styles.progressBarFill, { width: "73%" }]} />
              </View>
              <Text style={styles.progressFooter}>
                You share this opinion with over 12,400 other voters.
              </Text>
            </View>
          </View>

          <View style={styles.imageSection}>
            <View style={styles.imageCard}>
              <Image
                source={{
                  uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBz1f_6e2sJflN865-tCHwrzZ7bI_Dc_5Bj73zHkG40OkCdKw2ljr3nABtqlcuLa5FXxSzR4Cvnps_KtWjuLM-f4e1kA3eoIOQNe2zEvlFEc14_vLiEOpIOX2YWM8EGTqW2ll9tVYbni6f5P9h_yMzLckUND5aa6T---y3uMkX4oaTP03tUuW22FBJVM_poBun5XTn2GxgR27P_rKZnG2OvX3Z5EFEKQawJmNG7qu-23pyoQ25L9SYIiwX2z9iroo91TvWCXKHgcsU",
                }}
                style={styles.image}
                contentFit="cover"
              />
              <View style={styles.imageOverlay}>
                <Text style={styles.imageText}>Compare more trending tech opinions</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        <View style={[styles.bottomButtonContainer, { paddingBottom: insets.bottom + 16 }]}>
          <Pressable
            style={({ pressed }) => [
              styles.nextButton,
              pressed && styles.nextButtonPressed,
            ]}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Next Choice"
          >
            <Text style={styles.nextButtonText}>More similar polls</Text>
            <MaterialIcons name="arrow-forward" size={24} color="#fff" />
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
    alignItems: "center",
    justifyContent: "center",
  },
  mobileContainer: {
    flex: 1,
    width: "100%",
    backgroundColor: BG_DARK,
    overflow: "hidden",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 8,
    backgroundColor: "transparent",
  },
  iconButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  topBarTitle: {
    flex: 1,
    fontSize: 18,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    textAlign: "center",
    letterSpacing: -0.3,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  headlineSection: {
    paddingTop: 32,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  votedBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: `${PRIMARY}33`,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: `${PRIMARY}4D`,
    marginBottom: 16,
  },
  votedText: {
    fontSize: 12,
    fontFamily: "PlusJakartaSans_700Bold",
    color: PRIMARY,
    letterSpacing: 1,
    marginLeft: 8,
    textTransform: "uppercase",
  },
  headline: {
    fontSize: 32,
    fontFamily: "PlusJakartaSans_800ExtraBold",
    color: "#fff",
    textAlign: "center",
    letterSpacing: -0.5,
    lineHeight: 36,
    paddingBottom: 8,
  },
  subheadline: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_500Medium",
    color: "#94a3b8",
    textAlign: "center",
    lineHeight: 24,
  },
  gap: {
    height: 32,
  },
  statsGrid: {
    paddingHorizontal: 16,
    gap: 16,
  },
  statCardPrimary: {
    backgroundColor: PRIMARY,
    borderRadius: 12,
    padding: 24,
    gap: 8,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  statCardSecondary: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 24,
    gap: 8,
  },
  statCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statCardLabelPrimary: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_600SemiBold",
    color: "#fff",
  },
  statCardLabelSecondary: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_500Medium",
    color: "#94a3b8",
  },
  statCardValuePrimary: {
    fontSize: 48,
    fontFamily: "PlusJakartaSans_800ExtraBold",
    color: "#fff",
    letterSpacing: -2,
    lineHeight: 52,
  },
  statCardValueSecondary: {
    fontSize: 48,
    fontFamily: "PlusJakartaSans_800ExtraBold",
    color: "#fff",
    letterSpacing: -2,
    lineHeight: 52,
  },
  progressSection: {
    marginTop: 32,
    paddingHorizontal: 16,
  },
  progressCard: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 24,
    borderWidth: 1,
    borderColor: "#334155",
    gap: 16,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  progressLabel: {
    fontSize: 12,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#64748b",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  progressTitle: {
    fontSize: 18,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
  },
  progressPercentage: {
    fontSize: 24,
    fontFamily: "PlusJakartaSans_800ExtraBold",
    color: PRIMARY,
    lineHeight: 28,
  },
  progressBarContainer: {
    height: 12,
    borderRadius: 9999,
    backgroundColor: "#334155",
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 9999,
    backgroundColor: PRIMARY,
  },
  progressFooter: {
    fontSize: 14,
    fontFamily: "PlusJakartaSans_400Regular",
    color: "#64748b",
    fontStyle: "italic",
    marginTop: 4,
  },
  imageSection: {
    marginTop: 32,
    paddingHorizontal: 16,
  },
  imageCard: {
    aspectRatio: 16 / 9,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#1e293b",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
    opacity: 0.4,
  },
  imageOverlay: {
    position: "absolute",
    inset: 0,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "rgba(16, 25, 34, 0.8)",
  },
  imageText: {
    fontSize: 18,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    textAlign: "center",
  },
  bottomButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingTop: 40,
    backgroundColor: BG_DARK,
  },
  nextButton: {
    width: "100%",
    backgroundColor: PRIMARY,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 9999,
    gap: 8,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  nextButtonPressed: {
    transform: [{ scale: 0.98 }],
  },
  nextButtonText: {
    fontSize: 18,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
  },
});
