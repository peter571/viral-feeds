import { MaterialIcons } from "@expo/vector-icons";
import { useMutation, usePaginatedQuery, useQuery } from "convex/react";
import { useState } from "react";
import {
  Dimensions,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";

const PRIMARY = "#2b6cee";
const BG_DARK = "#101622";
const WHITE_10 = "rgba(255,255,255,0.1)";

const CATEGORY_LABELS: Record<string, string> = {
  identity: "IDENTITY",
  lifestyle: "LIFESTYLE",
  taste: "TASTE",
  fun: "FUN",
};

interface FeedItemData {
  id: Id<"choices">;
  category: string;
  question: string;
  pollId: Id<"choices">;
  optionA: string;
  optionB: string;
}

interface FeedItemProps {
  item: FeedItemData;
  screenHeight: number;
  maxContentWidth: number;
  currentUserId: Id<"users"> | null | undefined;
}

function FeedItem({
  item,
  screenHeight,
  maxContentWidth,
  currentUserId,
}: FeedItemProps) {
  const recordVote = useMutation(api.votes.recordVote);
  const [voting, setVoting] = useState(false);
  const [selectedOption, setSelectedOption] = useState<"A" | "B" | null>(null);

  const handleVote = async (votedOption: "A" | "B") => {
    if (voting) return;
    setSelectedOption(votedOption);
    setVoting(true);
    try {
      await recordVote({
        choiceId: item.pollId,
        votedOption,
        userId: currentUserId ?? undefined,
      });
    } catch {
      setVoting(false);
    }
  };

  return (
    <View
      style={[
        styles.itemContainer,
        { height: screenHeight, maxWidth: maxContentWidth },
      ]}
    >
      <View style={styles.card}>
        <View style={styles.pill}>
          <Text style={styles.pillText}>
            {CATEGORY_LABELS[item.category] ?? item.category.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.question}>{item.question}</Text>
        <View style={styles.choices}>
          <Pressable
            style={({ pressed }) => [
              styles.choiceBase,
              selectedOption === "A" && styles.choiceSelected,
              pressed && styles.choicePressed,
              voting && styles.choiceDisabled,
            ]}
            onPress={() => handleVote("A")}
            disabled={voting}
            accessibilityRole="button"
            accessibilityLabel={`Vote ${item.optionA}`}
          >
            <Text style={styles.choiceText}>{item.optionA}</Text>
            <MaterialIcons
              name="check-circle"
              size={28}
              color="rgba(255,255,255,0.7)"
            />
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.choiceBase,
              selectedOption === "B" && styles.choiceSelected,
              pressed && styles.choicePressed,
              voting && styles.choiceDisabled,
            ]}
            onPress={() => handleVote("B")}
            disabled={voting}
            accessibilityRole="button"
            accessibilityLabel={`Vote ${item.optionB}`}
          >
            <Text style={styles.choiceText}>{item.optionB}</Text>
            <MaterialIcons
              name="cancel"
              size={28}
              color="rgba(255,255,255,0.7)"
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export function FeedScreen() {
  const insets = useSafeAreaInsets();
  const { width, height } = Dimensions.get("window");
  const maxContentWidth = Math.min(480, width);
  const screenHeight = height - insets.top - insets.bottom;

  const currentUserId = useQuery(api.users.getCurrentUserId);
  const { results, status, loadMore } = usePaginatedQuery(
    api.choices.listFeedPage,
    {},
    { initialNumItems: 10 },
  );

  const feedData: FeedItemData[] = results;

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <View style={styles.gradientOrb1} pointerEvents="none" />
      <View style={styles.gradientOrb2} pointerEvents="none" />
      <FlatList
        data={feedData}
        renderItem={({ item }) => (
          <FeedItem
            item={item}
            screenHeight={screenHeight}
            maxContentWidth={maxContentWidth}
            currentUserId={currentUserId}
          />
        )}
        keyExtractor={(item) => item.id}
        snapToInterval={screenHeight}
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onEndReached={() => status === "CanLoadMore" && loadMore(10)}
        onEndReachedThreshold={0.5}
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
  choiceBase: {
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
  choiceSelected: {
    backgroundColor: PRIMARY,
    borderColor: PRIMARY,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  choicePressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  choiceDisabled: {
    opacity: 0.6,
  },
  choiceText: {
    fontSize: 24,
    fontFamily: "PlusJakartaSans_800ExtraBold",
    color: "#fff",
    letterSpacing: -0.5,
    fontStyle: "italic",
  },
});
