// app/otp.tsx
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { OtpInput } from "../components/OtpInput";
import { verifyOTP } from "../services/api";

export default function OTP() {
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const router = useRouter();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const inputs = useRef<Array<any>>([]);

  const handleChange = (text: string, index: number) => {
    const cleaned = text.replace(/\D/g, "").slice(-1);
    const newOtp = [...otp];
    newOtp[index] = cleaned;
    setOtp(newOtp);
    setError(null);

    if (cleaned && index < 5) {
      inputs.current[index + 1]?.focus();
    }

    const code = newOtp.join("");
    if (code.length === 6) {
      verifyCode(code);
    }
  };

  const handleBackspace = (index: number) => {
    if (index > 0 && otp[index] === "") {
      inputs.current[index - 1]?.focus();
    }
  };

  const verifyCode = async (code: string) => {
    try {
      setLoading(true);
      setError(null);
      const res = await verifyOTP(phone ?? "", code);

      if (res.verified) {
        router.replace("/home");
      } else {
        setError("Invalid code. Please try again.");
        Alert.alert("Invalid OTP");
      }
    } catch (e) {
      console.log("OTP verify error:", e);
      setError("Something went wrong. Please try again.");
      Alert.alert("Error", "Unable to verify OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    Alert.alert("Resend OTP", "Resend OTP not hooked up yet.");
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
          <Text style={styles.badge}>Step 2 of 2</Text>

          <Text style={styles.title}>Enter verification code</Text>
          {phone ? (
            <Text style={styles.subtitle}>
              We sent a 6-digit code to{" "}
              <Text style={styles.phone}>{phone}</Text>
            </Text>
          ) : (
            <Text style={styles.subtitle}>
              Enter the 6-digit code we just sent you.
            </Text>
          )}

          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <OtpInput
                key={index}
                ref={(ref) => (inputs.current[index] = ref)}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={({ nativeEvent }) => {
                  if (nativeEvent.key === "Backspace") {
                    handleBackspace(index);
                  }
                }}
              />
            ))}
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Text style={styles.helperText}>
            Didn’t receive the code?{" "}
            <Text style={styles.linkText} onPress={handleResend}>
              Resend
            </Text>
          </Text>

          {loading ? (
            <Text style={styles.loadingText}>Verifying code…</Text>
          ) : (
            <Text style={styles.hintText}>The code expires in 2 minutes.</Text>
          )}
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
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#111827",
    color: "#9ca3af",
    fontSize: 11,
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#f9fafb",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: "#9ca3af",
    marginBottom: 20,
  },
  phone: {
    color: "#e5e7eb",
    fontWeight: "600",
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    marginTop: 8,
  },
  errorText: {
    color: "#f97373",
    marginBottom: 8,
    fontSize: 12,
  },
  helperText: {
    marginTop: 4,
    color: "#9ca3af",
    fontSize: 12,
  },
  linkText: {
    color: "#93c5fd",
    fontWeight: "600",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 12,
    color: "#93c5fd",
  },
  hintText: {
    marginTop: 16,
    fontSize: 12,
    color: "#6b7280",
  },
});