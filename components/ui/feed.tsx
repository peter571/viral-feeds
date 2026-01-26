import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Dimensions, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PRIMARY = "#2b6cee";
const BG_DARK = "#101622";
const WHITE_10 = "rgba(255,255,255,0.1)";

interface FeedItemData {
  id: string;
  category: string;
  question: string;
  pollId: string;
}

interface FeedItemProps {
  item: FeedItemData;
  screenHeight: number;
  maxContentWidth: number;
}

function FeedItem({ item, screenHeight, maxContentWidth }: FeedItemProps) {
  const router = useRouter();

  return (
    <View style={[styles.itemContainer, { height: screenHeight, maxWidth: maxContentWidth }]}>
      <View style={styles.card}>
        <View style={styles.pill}>
          <Text style={styles.pillText}>{item.category}</Text>
        </View>
        <Text style={styles.question}>{item.question}</Text>
        <View style={styles.choices}>
          <Pressable
            style={({ pressed }) => [styles.choiceYes, pressed && styles.choicePressed]}
            onPress={() => router.push(`/result/${item.pollId}`)}
            accessibilityRole="button"
            accessibilityLabel="Vote Yes"
          >
            <Text style={styles.choiceYesText}>YES</Text>
            <MaterialIcons name="check-circle" size={28} color="rgba(255,255,255,0.7)" />
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.choiceNo, pressed && styles.choicePressed]}
            onPress={() => router.push(`/result/${item.pollId}`)}
            accessibilityRole="button"
            accessibilityLabel="Vote No"
          >
            <Text style={styles.choiceNoText}>NO</Text>
            <MaterialIcons name="cancel" size={28} color="rgba(255,255,255,0.7)" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const MOCK_FEED_DATA: FeedItemData[] = [
  {
    id: "1",
    category: "FOOD & DINING",
    question: "Is pineapple on pizza acceptable?",
    pollId: "poll-1",
  },
  {
    id: "2",
    category: "LIFESTYLE",
    question: "Morning person or night owl?",
    pollId: "poll-2",
  },
  {
    id: "3",
    category: "TASTE",
    question: "Coffee or tea?",
    pollId: "poll-3",
  },
];

export function FeedScreen() {
  const insets = useSafeAreaInsets();
  const { width, height } = Dimensions.get("window");
  const maxContentWidth = Math.min(480, width);
  const screenHeight = height - insets.top - insets.bottom;

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.gradientOrb1} pointerEvents="none" />
      <View style={styles.gradientOrb2} pointerEvents="none" />
      <FlatList
        data={MOCK_FEED_DATA}
        renderItem={({ item }) => (
          <FeedItem item={item} screenHeight={screenHeight} maxContentWidth={maxContentWidth} />
        )}
        keyExtractor={(item) => item.id}
        snapToInterval={screenHeight}
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_DARK,
  },
  gradientOrb1: {
    position: "absolute",
    top: -96,
    left: -96,
    width: 256,
    height: 256,
    borderRadius: 128,
    backgroundColor: "rgba(43, 108, 238, 0.12)",
  },
  gradientOrb2: {
    position: "absolute",
    top: "50%",
    right: -128,
    marginTop: -160,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(43, 108, 238, 0.08)",
  },
  listContent: {
    paddingHorizontal: 24,
  },
  itemContainer: {
    justifyContent: "center",
    alignSelf: "center",
    width: "100%",
    paddingTop: 88,
    paddingBottom: 140,
  },
  card: {
    gap: 16,
  },
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "rgba(43, 108, 238, 0.2)",
    borderRadius: 9999,
  },
  pillText: {
    fontSize: 11,
    fontFamily: "PlusJakartaSans_700Bold",
    color: PRIMARY,
    letterSpacing: 1.5,
  },
  question: {
    fontSize: 36,
    fontFamily: "PlusJakartaSans_800ExtraBold",
    color: "#fff",
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  choices: {
    gap: 16,
    maxWidth: 400,
  },
  choiceYes: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 80,
    paddingHorizontal: 32,
    backgroundColor: PRIMARY,
    borderRadius: 20,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  choiceNo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 80,
    paddingHorizontal: 32,
    backgroundColor: WHITE_10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: WHITE_10,
  },
  choicePressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  choiceYesText: {
    fontSize: 24,
    fontFamily: "PlusJakartaSans_800ExtraBold",
    color: "#fff",
    letterSpacing: -0.5,
    fontStyle: "italic",
  },
  choiceNoText: {
    fontSize: 24,
    fontFamily: "PlusJakartaSans_800ExtraBold",
    color: "#fff",
    letterSpacing: -0.5,
    fontStyle: "italic",
  },
});
