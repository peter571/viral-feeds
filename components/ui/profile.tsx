import { MaterialIcons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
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

const AVATAR_URI =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA-5T2zxfZ1OpVfmYznXcyU5u9_RHO8CQy7nvtN_XUCn9XuJD3QcJ_BKKdj1f7lDubQy3zP-uabc4PUQtbzXLEJPHMHnt7zk9Kn-kkOGLkPuc3A6bi86OF_Ssqkq61P-TOJdnKj94Oy0YPTt5AA7W2tDMmMJxXi894oxSLqlFxr6cn3uts-6i7zA-dCEQai6br8FPmbDUGCtRAByQZo0jtdA1ELMMFW5FUWJrRQ-Gleu6YvtQLWuJg9-hFqqPpYBP6DC8Y_WLBP";

const GRID_ITEMS = [
  {
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTiwE3EKa4Ievp6DXZdQo1lVoCr--pjSSDf-zDAJBtUdtQJNHqwtg_f7mijVN300hylgVjNeR2C2TJmus0XeYz3LiiJ6bUHLj1MKhOqSvdB2c6ieeaLG39sFlkzxQP0lvUligK2Jj1QLdFGTPzmvsH1_q82lOXztWoe2KAO8XGXQ6Z8qjUY8ikaSgDSDn5yJ0sQKw66Q7MYqeG6qXw7zYZBuFVKPsZ2BVICPGpocTIaq30CJwXnjSrgbTp3ux32n3c5LR3qZ5_",
    pct: 72,
    label: "72% MAJOR",
  },
  {
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcIan1YL4AYUt-HchGUd1PHcY99336Z8W8EbL0rfD4uObULlzVPFY0MpENkZt0VX8yhvqVi7AOibvsN32In-7e9HSzIqtoJFQO__E1uBxmw4lJTWEIdvKtlwpD2eFjalNMq_-kVEye2oQHyZMuFE1NoWUgdiY2t825gWXXq5JxZIj4gcvHocOhfK329mUUF9FXAP3PEzTB3KcmDS2g0ata7HKluu9N5jzYNzGGhTPB-yOIZoT2W-7PPpYj1uIbOwVxas7AV-hN",
    pct: 45,
    label: "SPLIT",
  },
  {
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDW4Jm36utYF1A7WxAcQDuh2p1ZnvMn272GL1V8QsF2gjrwFyfbQRVVMyIXLgcfCd0ionP1_ppwN-nwr25nXuWA95-zgXBeSesQle5XPRSneaIa7SR-wSCDzDFwYXNsSm0LU_yIHDngskSqr8FtTT4E3AOKA8MlGGjGqTktU3wmjmwqHRFLQVhCuz00XJpe0PQso6qDgTN9FgcPip9daXwg9f2BcJnIvcQbXE_NWkKNQnW7_HaIRuw-Tr3mU2iYW6G-wTXLKSj",
    pct: 88,
    label: "88% MAJOR",
  },
  {
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVVoddq_0rX9vORfw0SRMX3ldEeG531egweUU9Wp9MuuARhpPJfkdcWxTfg8vaBw2q_2kz8Zyva5ZXuNR77wYQAtnxO6_bIdg0eP83in5t09yKA7yFNMIlVBQ8t3dS2mxpgOVi0dLB8OwPeRkv8o5BefXzarWcgSnI6aEQS0CYGGo__kAeVBw0QjvEoA4mFsO_wmnttVsa5byB3zmn53PDC-DxIaXZzetqazgeN_6ii395NOaKFYvFKDMf1SDbdezftc5PlBkG",
    pct: 15,
    label: "RARE",
  },
  {
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqZU0Q28STUcNj4N64SFzORt62dAulKkU9yarcz3q1XkMyUnqv9xd6_ti4WZEonrJ8Ta1jaBeJHQwtMkMTfvQM-kSvTEBDKZj0HstZTbFp08_IsszFAn76Aha9gWbdMVczsh0q1TOAazv7M9y9yVBnoBvPsWPWgWiT3MkshLPhfd8wmeLZTJXL3Ym3IbXMNm_-Eqv3h_5E27RMMieUtHFWZUP4G1jkqliaEhLaIoYCKZdOLiRll7wsNr_auTyKDQTinweNoGTg",
    pct: 61,
    label: "61% MAJOR",
  },
  {
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCz4YqPKg06hSPzQ-eAVQaQl1mhtla_cSevV0y-fJHb2GVPilbHiN0qd6utGQfQNvVtiZuCM1kIH2OWkjjpYZOdL_hOGpKBpUHRFyIq49HUd-vomnGBYm4M4XBjA0x4rtomk_5JT2jm828v3HG_T_8_ioaAd69eLUh9-QiSVS_9LIDqWB4iomBLXG4oqYGt3zOLKeCl4V3hVKhN5IHbIUGZeupZB7gjVQheoGCSBD5oM0TMmeAvjDsLxNzZc1hgvSx1vLr2vXn",
    pct: 95,
    label: "ULTRA MAJOR",
  },
  {
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWtSA5HGaT9U-ifJWtsVng5XrvhmQW2ZF1Y-umqwkvrUu80kAlnn1wNZIm1FoOrtFv0VU2fdV4j5PK6mqT65hY2qUvJuHX1G184XJCEE27laAxArQ9DrGpqWUaZGOL08BOcY6_MJKi7q7-Dy580zH2yz-14r3gs7ZGjes8Jt9Z_rOQ5prcaHS28BiPGja70FBLx4LX7vixWPzjJflcACvozRD3ZOBEnO1TQW8qiq2iM5lBxmejGOzh1PXqejQLMFvKj8GWmrSe",
    pct: 50,
    label: "TIED",
  },
  {
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFjAcT_Ga1Q5cIxtXP8De3-N576ygJZVXxT5IGfqmUmmBvRe92ei-uJR-pRyLxvjIN3GerQwqrVWto2nJ6HlgG32zw1CU-GpdlJ6t1o4keEl6-5ZWpcrbipORrvDN7DzPk-mjcKR4EsONPXl70d82SLDpH7azvc_vzzX9mjcS7S__4zQUS-VOs8PSADNcbUC58DIdC9xudQ7LydRvH1ykCEYipO8dOusH-dxlzfmgRGe7NHR-AiDjUJWGMD-9VXr6sx0788A2U",
    pct: 32,
    label: "32% MAJOR",
  },
  {
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHbJuaJiueEBPRss1rI_84_q6dLMlgkqMGkCvYdgupdkQ3hb7qqnpmk2_6CgegdQQBoB8-00_7oFWt4j8z5iWRXS8yZc9xeFly6MchYOQaT2R3_Uv91kzRhS5DpBOXjKEry7ZCZ0iHBMXceUXAxXIOKPak3FT1l2DwxllXEuvwSNDgrsQqQHtV0UwR6pb3iz94WV7k1EbNvFJRlbLrfbs0zhxMxGSIpVpGIsKpVWDw-w1A-kOLzy4Jlg_GYfkPrnJ3YSu-uytz",
    pct: 68,
    label: "68% MAJOR",
  },
];

export function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<"polls" | "saved">("polls");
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

  const displayName = profile?.displayName?.trim() || "@alex_major";
  const avatarUrl = profile?.avatarUrl?.trim() || AVATAR_URI;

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
            <Text style={[styles.statValue, { color: PRIMARY }]}>1.2k</Text>
            <Text style={styles.statLabel}>VOTES CAST</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>85%</Text>
            <Text style={styles.statLabel}>MAJORITIES</Text>
          </View>
        </View>

        <View style={styles.tabs}>
          <Pressable
            style={[styles.tab, activeTab === "polls" && styles.tabActive]}
            onPress={() => setActiveTab("polls")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "polls" && styles.tabTextActive,
              ]}
            >
              My Polls
            </Text>
          </Pressable>
          <Pressable
            style={[styles.tab, activeTab === "saved" && styles.tabActive]}
            onPress={() => setActiveTab("saved")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "saved" && styles.tabTextActive,
              ]}
            >
              Saved
            </Text>
          </Pressable>
        </View>

        {activeTab === "polls" && (
          <View style={[styles.grid, { width: contentWidth, gap }]}>
            {GRID_ITEMS.map((item, i) => (
              <View
                key={i}
                style={[styles.gridItem, { width: cellSize, height: cellSize }]}
              >
                <Image
                  source={{ uri: item.uri }}
                  style={StyleSheet.absoluteFill}
                  contentFit="cover"
                />
                <View style={styles.progressTrack}>
                  <View
                    style={[styles.progressFill, { width: `${item.pct}%` }]}
                  />
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.label}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {activeTab === "saved" && (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No saved polls yet</Text>
          </View>
        )}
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
  progressTrack: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: "rgba(30, 41, 59, 0.5)",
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
