import { MaterialIcons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { api } from "../../convex/_generated/api";

const PRIMARY = "#2b6cee";
const BG_DARK = "#101622";
const BORDER = "#3b4354";
const MUTED = "#9da6b9";

const PLACEHOLDER_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA-5T2zxfZ1OpVfmYznXcyU5u9_RHO8CQy7nvtN_XUCn9XuJD3QcJ_BKKdj1f7lDubQy3zP-uabc4PUQtbzXLEJPHMHnt7zk9Kn-kkOGLkPuc3A6bi86OF_Ssqkq61P-TOJdnKj94Oy0YPTt5AA7W2tDMmMJxXi894oxSLqlFxr6cn3uts-6i7zA-dCEQai6br8FPmbDUGCtRAByQZo0jtdA1ELMMFW5FUWJrRQ-Gleu6YvtQLWuJg9-hFqqPpYBP6DC8Y_WLBP";

export function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get("window");
  const maxW = Math.min(480, width);
  const contentWidth = maxW - 32;
  const gap = 2;
  const cellSize = (contentWidth - gap * 2) / 3;

  const currentUserId = useQuery(api.users.getCurrentUserId);
  const profile = useQuery(
    api.users.getUserProfile,
    currentUserId ? { userId: currentUserId } : "skip",
  );
  const stats = useQuery(
    api.users.getUserStats,
    currentUserId ? { userId: currentUserId } : "skip",
  );
  const votedChoices = useQuery(
    api.votes.getVotedChoicesWithResults,
    currentUserId ? { userId: currentUserId } : "skip",
  );

  const displayName = profile?.displayName?.trim() ?? "Profile";
  const avatarUrl = profile?.avatarUrl?.trim() ?? PLACEHOLDER_AVATAR;
  const totalVotes = stats?.totalVotes ?? 0;
  const majorityPct =
    stats && stats.totalVotes > 0
      ? Math.round((stats.majorityVotes / stats.totalVotes) * 100)
      : 0;
  const gridItems = votedChoices ?? [];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.topBar}>
        <Pressable
          style={styles.iconBtn}
          onPress={() => router.navigate("/feed")}
          accessibilityRole="button"
          accessibilityLabel="Back to Feed"
        >
          <MaterialIcons name="arrow-back-ios" size={20} color="#fff" />
        </Pressable>
        <Text style={styles.title}>Profile</Text>
        <Pressable
          style={styles.iconBtn}
          onPress={() => router.push("/settings")}
          accessibilityRole="button"
          accessibilityLabel="Settings"
        >
          <MaterialIcons name="settings" size={24} color="#fff" />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.avatarWrap}>
            <Image
              source={{ uri: avatarUrl }}
              style={styles.avatar}
              contentFit="cover"
              accessibilityLabel="User avatar"
            />
            <View style={styles.verifiedBadge}>
              <MaterialIcons name="verified" size={12} color="#fff" />
            </View>
          </View>
          <Text style={styles.username}>{displayName}</Text>
          <Pressable
            style={({ pressed }) => [
              styles.editBtn,
              pressed && styles.editBtnPressed,
            ]}
            onPress={() => router.push("/edit-profile")}
            accessibilityRole="button"
            accessibilityLabel="Edit profile"
          >
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </Pressable>
        </View>

        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: PRIMARY }]}>
              {totalVotes >= 1000
                ? `${(totalVotes / 1000).toFixed(1)}k`
                : totalVotes}
            </Text>
            <Text style={styles.statLabel}>VOTES CAST</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{majorityPct}%</Text>
            <Text style={styles.statLabel}>MAJORITIES</Text>
          </View>
        </View>

        <View style={styles.tabs}>
          <Pressable style={[styles.tab, styles.tabActive]}>
            <Text style={[styles.tabText, styles.tabTextActive]}>My Polls</Text>
          </Pressable>
        </View>

        <View style={[styles.grid, { width: contentWidth, gap }]}>
          {gridItems.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No polls voted yet</Text>
            </View>
          ) : (
            gridItems.map((item) => (
              <Pressable
                key={item.choiceId}
                style={[styles.gridItem, { width: cellSize, height: cellSize }]}
                onPress={() => router.push(`/result/${item.choiceId}`)}
                accessibilityRole="button"
                accessibilityLabel={`View result: ${item.optionA} or ${item.optionB}`}
              >
                <View
                  style={[
                    styles.gridItemPlaceholder,
                    { width: cellSize, height: cellSize },
                  ]}
                />
                <View
                  style={[
                    styles.gridItemQuestionWrap,
                    { width: cellSize, height: cellSize },
                  ]}
                >
                  <Text style={styles.gridItemQuestion} numberOfLines={3}>
                    {item.optionA} or {item.optionB}?
                  </Text>
                </View>
                <View style={styles.progressTrack}>
                  <View
                    style={[styles.progressFill, { width: `${item.pct}%` }]}
                  />
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.label}</Text>
                </View>
              </Pressable>
            ))
          )}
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
    backgroundColor: "rgba(16, 22, 34, 0.9)",
  },
  iconBtn: {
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
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    maxWidth: 480,
    alignSelf: "center",
    width: "100%",
    paddingHorizontal: 16,
  },
  header: {
    alignItems: "center",
    gap: 20,
    paddingTop: 24,
    paddingBottom: 8,
  },
  avatarWrap: {
    position: "relative",
  },
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 4,
    borderColor: "rgba(43, 108, 238, 0.2)",
  },
  verifiedBadge: {
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: PRIMARY,
    borderWidth: 4,
    borderColor: BG_DARK,
    alignItems: "center",
    justifyContent: "center",
  },
  username: {
    fontSize: 24,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_400Regular",
    color: MUTED,
  },
  editBtn: {
    minWidth: 140,
    width: "100%",
    height: 44,
    borderRadius: 9999,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  editBtnPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  editBtnText: {
    fontSize: 14,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: 0.5,
  },
  stats: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingVertical: 12,
  },
  statCard: {
    flex: 1,
    minWidth: 100,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  statValue: {
    fontSize: 24,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: -0.3,
  },
  statLabel: {
    fontSize: 11,
    fontFamily: "PlusJakartaSans_700Bold",
    color: MUTED,
    letterSpacing: 1,
  },
  tabs: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingBottom: 17,
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
  },
  tabActive: {
    borderBottomColor: PRIMARY,
  },
  tabText: {
    fontSize: 14,
    fontFamily: "PlusJakartaSans_700Bold",
    color: MUTED,
  },
  tabTextActive: {
    color: "#fff",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingVertical: 4,
  },
  gridItem: {
    overflow: "hidden",
    borderRadius: 0,
  },
  gridItemPlaceholder: {
    position: "absolute",
    left: 0,
    top: 0,
    backgroundColor: "rgba(43, 108, 238, 0.15)",
  },
  gridItemQuestionWrap: {
    position: "absolute",
    left: 0,
    top: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  gridItemQuestion: {
    fontSize: 11,
    fontFamily: "PlusJakartaSans_600SemiBold",
    color: "#fff",
    lineHeight: 14,
    textAlign: "center",
  },
  progressTrack: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  progressFill: {
    height: "100%",
    backgroundColor: PRIMARY,
  },
  badge: {
    position: "absolute",
    top: 4,
    right: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  badgeText: {
    fontSize: 9,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: 0.5,
  },
  empty: {
    paddingVertical: 48,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    fontFamily: "PlusJakartaSans_400Regular",
    color: MUTED,
  },
});
