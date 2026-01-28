import { useLocalSearchParams } from "expo-router";
import { ResetPasswordScreen } from "../components/ui/reset-password";

export default function ResetPasswordRoute() {
  const { email } = useLocalSearchParams<{ email?: string }>();
  return (
    <ResetPasswordScreen
      initialEmail={typeof email === "string" ? email : undefined}
    />
  );
}
