import { MaterialIcons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";

const PRIMARY = "#137fec";
const BG_DARK = "#101922";

export function ResultScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { pollId } = useLocalSearchParams<{ pollId?: string }>();
  const choiceId =
    typeof pollId === "string" ? (pollId as Id<"choices">) : undefined;

  const results = useQuery(
    api.votes.getChoiceResults,
    choiceId ? { choiceId } : "skip",
  );
  const myVote = useQuery(
    api.votes.getMyVoteForChoice,
    choiceId ? { choiceId } : "skip",
  );

  const isLoading = !!choiceId && results === undefined;
  const notFound = !choiceId || results === null;

  const myPct =
    results && myVote
      ? myVote === "A"
        ? results.percentageA
        : results.percentageB
      : null;
  const otherPct =
    results && myVote
      ? myVote === "A"
        ? results.percentageB
        : results.percentageA
      : null;
  const myLabel =
    results && myVote
      ? myVote === "A"
        ? results.optionA
        : results.optionB
      : null;
  const otherLabel =
    results && myVote
      ? myVote === "A"
        ? results.optionB
        : results.optionA
      : null;
  const myVotesCount =
    results && myVote ? (myVote === "A" ? results.votesA : results.votesB) : 0;
  const isMajority = myPct !== null && myPct >= 50;
  const isSplit = results && Math.abs(results.percentageA - 50) <= 5;
  const questionText = results
    ? `${results.optionA} or ${results.optionB}?`
    : "";

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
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

        {isLoading ? (
          <View style={styles.centered}>
            <Text style={styles.mutedText}>Loading…</Text>
          </View>
        ) : notFound ? (
          <View style={styles.centered}>
            <Text style={styles.mutedText}>Poll not found</Text>
          </View>
        ) : results ? (
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={[
              styles.scrollContent,
              { paddingBottom: 140 },
            ]}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.headlineSection}>
              <Text style={styles.questionText}>{questionText}</Text>
              {myVote && (
                <View style={styles.votedBadge}>
                  <MaterialIcons
                    name="check-circle"
                    size={16}
                    color={PRIMARY}
                  />
                  <Text style={styles.votedText}>VOTED</Text>
                </View>
              )}
              <Text style={styles.headline}>
                {!myVote
                  ? "Poll results"
                  : isSplit
                    ? "Split opinion"
                    : isMajority
                      ? "You are in the MAJORITY"
                      : "You are in the MINORITY"}
              </Text>
            </View>

            <View style={styles.gap} />

            <View style={styles.statsGrid}>
              <View style={styles.statCardPrimary}>
                <View style={styles.statCardHeader}>
                  <Text style={styles.statCardLabelPrimary} numberOfLines={1}>
                    {myVote ? `Your vote: ${myLabel}` : results.optionA}
                  </Text>
                  {myVote && (
                    <MaterialIcons name="how-to-reg" size={24} color="#fff" />
                  )}
                </View>
                <Text style={styles.statCardValuePrimary}>
                  {myVote ? `${myPct}%` : `${results.percentageA}%`}
                </Text>
              </View>
              <View style={styles.statCardSecondary}>
                <View style={styles.statCardHeader}>
                  <Text style={styles.statCardLabelSecondary} numberOfLines={1}>
                    {myVote ? otherLabel : results.optionB}
                  </Text>
                </View>
                <Text style={styles.statCardValueSecondary}>
                  {myVote ? `${otherPct}%` : `${results.percentageB}%`}
                </Text>
              </View>
            </View>

            <View style={styles.progressSection}>
              <View style={styles.progressCard}>
                <View style={styles.progressHeader}>
                  <View>
                    <Text style={styles.progressLabel}>MAJORITY ALIGNMENT</Text>
                    <Text style={styles.progressTitle}>
                      {results.percentageA >= 50
                        ? results.optionA
                        : results.optionB}
                    </Text>
                  </View>
                  <Text style={styles.progressPercentage}>
                    {Math.max(results.percentageA, results.percentageB)}%
                  </Text>
                </View>
                <View style={styles.progressBarContainer}>
                  <View
                    style={[
                      styles.progressBarFill,
                      {
                        width: `${Math.max(results.percentageA, results.percentageB)}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.progressFooter}>
                  {results.totalVotes === 0
                    ? "No votes yet."
                    : myVote
                      ? `You share this opinion with ${myVotesCount} other voter${myVotesCount === 1 ? "" : "s"}.`
                      : `${results.totalVotes} total vote${results.totalVotes === 1 ? "" : "s"}.`}
                </Text>
              </View>
            </View>
          </ScrollView>
        ) : null}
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
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  mutedText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_500Medium",
    color: "#94a3b8",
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
  questionText: {
    fontSize: 18,
    fontFamily: "PlusJakartaSans_600SemiBold",
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: 12,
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
    paddingBottom: 16,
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
