// app/index.tsx
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { sendOTP } from "../services/api";

export default function Index() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Auto-format for Indian numbers:
  // - If user types 10 digits, we send +91xxxxxxxxxx
  // - If they already start with +, we respect what they type
  const formatIndianPhone = (value: string) => {
    const trimmed = value.trim();
    if (trimmed.startsWith("+")) return trimmed;

    const digits = value.replace(/\D/g, "");

    // Assume Indian number when user types up to 10 digits
    if (digits.length <= 10) {
      return `+91${digits}`;
    }

    // Fallback: prefix + and keep digits
    return `+${digits}`;
  };

  // Validate only Indian mobile numbers: +91 followed by 10 digits
  const validatePhone = (value: string) => {
    const indianRegex = /^\+91\d{10}$/;
    return indianRegex.test(value);
  };

  const handleSendOTP = async () => {
    setError(null);

    if (!validatePhone(phone)) {
      setError(
        "Enter a valid Indian mobile number (10 digits), e.g. +919876543210."
      );
      return;
    }

    try {
      setLoading(true);
      await sendOTP(phone);
      router.push({
        pathname: "/otp",
        params: { phone },
      });
    } catch (error) {
      console.log("ERROR:", error);
      const message =
        error instanceof Error
          ? error.message
          : "Failed to send OTP. Please try again.";
      Alert.alert("Error", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: "padding", android: undefined })}
    >
      <View style={styles.gradientBg}>
        <View style={styles.circleLarge} />
        <View style={styles.circleSmall} />

        <View style={styles.card}>
          <View style={styles.logoRow}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoText}>OTP</Text>
            </View>
            <Text style={styles.logoTitle}>SwiftAuth</Text>
          </View>

          <Text style={styles.title}>Verify your phone</Text>
          <Text style={styles.subtitle}>
            Enter your mobile number and we’ll send you a one-time password to
            sign in securely.
          </Text>

          <Text style={styles.label}>Mobile number</Text>
          <TextInput
            placeholder="10-digit Indian mobile number"
            placeholderTextColor="#6b7280"
            value={phone}
            onChangeText={(value) => {
              const formatted = formatIndianPhone(value);
              setPhone(formatted);
              if (error) setError(null);
            }}
            keyboardType="phone-pad"
            autoCapitalize="none"
            style={[styles.input, error ? styles.inputError : null]}
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <TouchableOpacity
            style={[styles.button, loading ? styles.buttonDisabled : null]}
            onPress={handleSendOTP}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Send OTP</Text>
            )}
          </TouchableOpacity>

          <Text style={styles.footerText}>
            By continuing, you agree to our{" "}
            <Text style={styles.link}>Terms</Text> and{" "}
            <Text style={styles.link}>Privacy Policy</Text>.
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  gradientBg: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  circleLarge: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#1d4ed8",
    opacity: 0.18,
    top: -40,
    right: -60,
  },
  circleSmall: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#4f46e5",
    opacity: 0.22,
    bottom: -40,
    left: -40,
  },
  card: {
    borderRadius: 24,
    padding: 24,
    backgroundColor: "#020617EE",
    borderWidth: 1,
    borderColor: "#1f2937",
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  logoCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  logoText: {
    color: "#f9fafb",
    fontWeight: "700",
    fontSize: 16,
  },
  logoTitle: {
    color: "#e5e7eb",
    fontSize: 18,
    fontWeight: "600",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#f9fafb",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: "#9ca3af",
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    color: "#9ca3af",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#374151",
    backgroundColor: "#020617",
    color: "#f9fafb",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
  },
  inputError: {
    borderColor: "#f97373",
  },
  errorText: {
    color: "#f97373",
    marginTop: 6,
    fontSize: 12,
  },
  button: {
    marginTop: 18,
    backgroundColor: "#2563eb",
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
    shadowColor: "#2563eb",
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 6,
  },
  buttonDisabled: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#f9fafb",
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  footerText: {
    marginTop: 14,
    fontSize: 11,
    color: "#6b7280",
  },
  link: {
    color: "#93c5fd",
    textDecorationLine: "underline",
  },
});
