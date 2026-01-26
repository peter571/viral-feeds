import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

const PRIMARY = "#137fec";
const GRAY_ICON = "#9ca3af";
const MUTED = "#9dabb9";

interface SettingRowProps {
  icon: keyof typeof MaterialIcons.glyphMap;
  iconPrimary?: boolean;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onPress?: () => void;
  bordered?: boolean;
}

export function SettingRow({
  icon,
  iconPrimary = true,
  title,
  subtitle,
  right,
  onPress,
  bordered,
}: SettingRowProps) {
  const content = (
    <>
      <View style={[styles.rowIcon, iconPrimary && styles.rowIconPrimary]}>
        <MaterialIcons
          name={icon}
          size={22}
          color={iconPrimary ? PRIMARY : GRAY_ICON}
        />
      </View>
      <View style={styles.rowContent}>
        <Text style={styles.rowTitle} numberOfLines={1}>
          {title}
        </Text>
        {subtitle != null && (
          <Text style={styles.rowSubtitle} numberOfLines={2}>
            {subtitle}
          </Text>
        )}
      </View>
      {right != null && <View style={styles.rowRight}>{right}</View>}
    </>
  );

  const wrapperStyle = [
    styles.row,
    subtitle != null && styles.rowTall,
    bordered && styles.rowBorder,
  ];

  if (onPress) {
    return (
      <Pressable
        style={({ pressed }) => [...wrapperStyle, pressed && styles.rowPressed]}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={title}
      >
        {content}
      </Pressable>
    );
  }
  return <View style={wrapperStyle}>{content}</View>;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 56,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 16,
  },
  rowTall: {
    minHeight: 72,
  },
  rowBorder: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
  },
  rowPressed: {
    opacity: 0.8,
  },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  rowIconPrimary: {
    backgroundColor: "rgba(19, 127, 236, 0.15)",
  },
  rowContent: {
    flex: 1,
    minWidth: 0,
    justifyContent: "center",
  },
  rowTitle: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_500Medium",
    color: "#fff",
  },
  rowSubtitle: {
    fontSize: 14,
    fontFamily: "PlusJakartaSans_400Regular",
    color: MUTED,
    marginTop: 2,
  },
  rowRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});
