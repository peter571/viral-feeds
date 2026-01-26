import { MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PRIMARY = "#2b6cee";
const BG_DARK = "#101622";
const CARD_BG = "#1a2632";
const BORDER = "rgba(255,255,255,0.08)";
const MUTED = "#9da6b9";

const AVATAR_URI =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA-5T2zxfZ1OpVfmYznXcyU5u9_RHO8CQy7nvtN_XUCn9XuJD3QcJ_BKKdj1f7lDubQy3zP-uabc4PUQtbzXLEJPHMHnt7zk9Kn-kkOGLkPuc3A6bi86OF_Ssqkq61P-TOJdnKj94Oy0YPTt5AA7W2tDMmMJxXi894oxSLqlFxr6cn3uts-6i7zA-dCEQai6br8FPmbDUGCtRAByQZo0jtdA1ELMMFW5FUWJrRQ-Gleu6YvtQLWuJg9-hFqqPpYBP6DC8Y_WLBP";

type Gender = "male" | "female" | "other" | "prefer-not-to-say";

export function EditProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [username, setUsername] = useState("@alex_major");
  const [selectedGender, setSelectedGender] =
    useState<Gender>("prefer-not-to-say");
  const [avatarUri, setAvatarUri] = useState(AVATAR_URI);

  const genders: { value: Gender; label: string }[] = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "other", label: "Other" },
    { value: "prefer-not-to-say", label: "Prefer not to say" },
  ];

  const handleSave = () => {
    router.back();
  };

  const handleImagePicker = () => {
    console.log("Open image picker");
  };

  return (
    <View style={[styles.container]}>
      <View style={styles.topBar}>
        <Pressable
          style={styles.backBtn}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <MaterialIcons name="arrow-back-ios" size={20} color="#fff" />
        </Pressable>
        <Text style={styles.title}>Edit Profile</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.avatarSection}>
          <Pressable
            style={styles.avatarWrapper}
            onPress={handleImagePicker}
            accessibilityRole="button"
            accessibilityLabel="Change profile picture"
          >
            <Image
              source={{ uri: avatarUri }}
              style={styles.avatar}
              contentFit="cover"
              accessibilityLabel="Profile picture"
            />
            <View style={styles.avatarEditOverlay}>
              <View style={styles.avatarEditIcon}>
                <MaterialIcons name="camera-alt" size={24} color="#fff" />
              </View>
            </View>
          </Pressable>
          <Text style={styles.avatarHint}>Tap to change photo</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>USERNAME</Text>
          <View style={styles.card}>
            <View style={styles.inputRow}>
              <MaterialIcons name="person" size={22} color={PRIMARY} />
              <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                placeholder="Enter username"
                placeholderTextColor={MUTED}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>GENDER</Text>
          <View style={styles.card}>
            {genders.map((gender, index) => (
              <Pressable
                key={gender.value}
                style={({ pressed }) => [
                  styles.genderOption,
                  index < genders.length - 1 && styles.genderOptionBordered,
                  pressed && styles.genderOptionPressed,
                ]}
                onPress={() => setSelectedGender(gender.value)}
                accessibilityRole="button"
                accessibilityLabel={`Select ${gender.label}`}
              >
                <View style={styles.genderOptionContent}>
                  <View
                    style={[
                      styles.radio,
                      selectedGender === gender.value && styles.radioSelected,
                    ]}
                  >
                    {selectedGender === gender.value && (
                      <View style={styles.radioInner} />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.genderOptionText,
                      selectedGender === gender.value &&
                        styles.genderOptionTextSelected,
                    ]}
                  >
                    {gender.label}
                  </Text>
                </View>
                {selectedGender === gender.value && (
                  <MaterialIcons name="check" size={20} color={PRIMARY} />
                )}
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.saveSection}>
          <Pressable
            style={({ pressed }) => [
              styles.saveButton,
              pressed && styles.saveButtonPressed,
            ]}
            onPress={handleSave}
            accessibilityRole="button"
            accessibilityLabel="Save changes"
          >
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </Pressable>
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
  backBtn: {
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
  avatarSection: {
    alignItems: "center",
    paddingTop: 32,
    paddingBottom: 24,
    gap: 12,
  },
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: `${PRIMARY}33`,
  },
  avatarEditOverlay: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: PRIMARY,
    borderWidth: 4,
    borderColor: BG_DARK,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  avatarEditIcon: {
    alignItems: "center",
    justifyContent: "center",
  },
  avatarHint: {
    fontSize: 14,
    fontFamily: "PlusJakartaSans_400Regular",
    color: MUTED,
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
  genderOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    minHeight: 56,
  },
  genderOptionBordered: {
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  genderOptionPressed: {
    opacity: 0.8,
  },
  genderOptionContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: MUTED,
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    borderColor: PRIMARY,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: PRIMARY,
  },
  genderOptionText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_500Medium",
    color: MUTED,
  },
  genderOptionTextSelected: {
    color: "#fff",
    fontFamily: "PlusJakartaSans_600SemiBold",
  },
  saveSection: {
    paddingTop: 32,
    paddingBottom: 16,
  },
  saveButton: {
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
  saveButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  saveButtonText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: 0.5,
  },
});
