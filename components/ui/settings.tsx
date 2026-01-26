import { MaterialIcons } from "@expo/vector-icons";
import Constants from "expo-constants";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SettingRow } from "./setting-row";

const PRIMARY = "#137fec";
const BG_DARK = "#101922";
const CARD_BG = "#1a2632";
const BORDER = "rgba(255,255,255,0.08)";
const MUTED = "#9dabb9";
const GRAY_ICON = "#9ca3af";

export function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const version = Constants.expoConfig?.version ?? "1.0.0";

  const handleChangePassword = () => {
    setShowPasswordModal(true);
  };

  const handleConfirmPasswordChange = () => {
    setShowPasswordModal(false);
    router.push("/settings/change-password");
  };

  const handleCancelPasswordChange = () => {
    setShowPasswordModal(false);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.topBar}>
        <Pressable
          style={styles.backBtn}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <MaterialIcons name="arrow-back-ios" size={20} color="#fff" />
        </Pressable>
        <Text style={styles.title}>Settings</Text>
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
        <Text style={styles.sectionTitle}>ACCOUNT</Text>
        <View style={styles.card}>
          <SettingRow
            icon="mail"
            title="Email"
            subtitle="alex.major@example.com"
            right={<MaterialIcons name="chevron-right" size={22} color={GRAY_ICON} />}
            onPress={() => {}}
          />
          <SettingRow
            icon="link"
            title="Linked Socials"
            right={
              <>
                <Text style={styles.rowHint}>Apple, Google</Text>
                <MaterialIcons name="chevron-right" size={22} color={GRAY_ICON} />
              </>
            }
            onPress={() => {}}
            bordered
          />
          <SettingRow
            icon="lock"
            title="Change Password"
            right={<MaterialIcons name="chevron-right" size={22} color={GRAY_ICON} />}
            onPress={handleChangePassword}
            bordered
          />
        </View>

        <Text style={styles.sectionTitle}>PREFERENCES</Text>
        <View style={styles.card}>
          <SettingRow
            icon="notifications"
            title="Push Notifications"
            right={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: BORDER, true: PRIMARY }}
                thumbColor="#fff"
              />
            }
          />
          <SettingRow
            icon="dark-mode"
            iconPrimary
            title="Dark Mode"
            right={
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: BORDER, true: PRIMARY }}
                thumbColor="#fff"
              />
            }
            bordered
          />
        </View>

        <Text style={styles.sectionTitle}>LEGAL</Text>
        <View style={styles.card}>
          <SettingRow
            icon="policy"
            iconPrimary={false}
            title="Privacy Policy"
            right={<MaterialIcons name="chevron-right" size={22} color={GRAY_ICON} />}
            onPress={() => {}}
          />
          <SettingRow
            icon="description"
            iconPrimary={false}
            title="Terms of Service"
            right={<MaterialIcons name="chevron-right" size={22} color={GRAY_ICON} />}
            onPress={() => {}}
            bordered
          />
        </View>

        <View style={styles.logoutSection}>
          <Pressable
            style={({ pressed }) => [
              styles.logoutBtn,
              pressed && styles.logoutBtnPressed,
            ]}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Log out"
          >
            <Text style={styles.logoutText}>Log Out</Text>
          </Pressable>
          <Text style={styles.version}>Viral Feeds v{version}</Text>
        </View>
      </ScrollView>

      <Modal
        visible={showPasswordModal}
        transparent
        animationType="fade"
        onRequestClose={handleCancelPasswordChange}
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={styles.modalBackdrop}
            onPress={handleCancelPasswordChange}
          />
          <View style={styles.modalContent}>
            <View style={styles.modalIconContainer}>
              <MaterialIcons name="mail-outline" size={32} color={PRIMARY} />
            </View>
            <Text style={styles.modalTitle}>Change Password</Text>
            <Text style={styles.modalMessage}>
              A verification code will be sent to your email address. Do you want to continue?
            </Text>
            <View style={styles.modalButtons}>
              <Pressable
                style={({ pressed }) => [
                  styles.modalButton,
                  styles.modalButtonCancel,
                  pressed && styles.modalButtonPressed,
                ]}
                onPress={handleCancelPasswordChange}
                accessibilityRole="button"
                accessibilityLabel="Cancel"
              >
                <Text style={styles.modalButtonCancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.modalButton,
                  styles.modalButtonConfirm,
                  pressed && styles.modalButtonPressed,
                ]}
                onPress={handleConfirmPasswordChange}
                accessibilityRole="button"
                accessibilityLabel="Continue"
              >
                <Text style={styles.modalButtonConfirmText}>Continue</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
    backgroundColor: "rgba(16, 25, 34, 0.9)",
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
    paddingRight: 48,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    maxWidth: 430,
    alignSelf: "center",
    width: "100%",
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    letterSpacing: 1,
    opacity: 0.6,
    paddingHorizontal: 4,
    paddingTop: 24,
    paddingBottom: 8,
  },
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    overflow: "hidden",
  },
  rowHint: {
    fontSize: 12,
    fontFamily: "PlusJakartaSans_500Medium",
    color: GRAY_ICON,
  },
  logoutSection: {
    paddingHorizontal: 4,
    marginTop: 48,
    marginBottom: 32,
  },
  logoutBtn: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  logoutBtnPressed: {
    backgroundColor: "rgba(239, 68, 68, 0.2)",
  },
  logoutText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#ef4444",
  },
  version: {
    fontSize: 12,
    fontFamily: "PlusJakartaSans_500Medium",
    color: MUTED,
    textAlign: "center",
    marginTop: 24,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalBackdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: {
    width: "85%",
    maxWidth: 400,
    backgroundColor: CARD_BG,
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 12,
  },
  modalIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: `${PRIMARY}20`,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
    marginBottom: 12,
    textAlign: "center",
  },
  modalMessage: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_400Regular",
    color: MUTED,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 9999,
    alignItems: "center",
    justifyContent: "center",
  },
  modalButtonCancel: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: BORDER,
  },
  modalButtonConfirm: {
    backgroundColor: PRIMARY,
  },
  modalButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  modalButtonCancelText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_600SemiBold",
    color: "#fff",
  },
  modalButtonConfirmText: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_700Bold",
    color: "#fff",
  },
});
