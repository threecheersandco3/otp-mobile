import { useState, useRef } from "react";
import { View, Text, TextInput, StyleSheet, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { verifyOTP } from "../services/api";

export default function OTP() {
  const { phone } = useLocalSearchParams();
  const router = useRouter();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const inputs = useRef<any[]>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputs.current[index + 1].focus();
    }

    if (newOtp.join("").length === 6) {
      verifyCode(newOtp.join(""));
    }
  };

  const handleBackspace = (index: number) => {
    if (index > 0 && otp[index] === "") {
      inputs.current[index - 1].focus();
    }
  };

  const verifyCode = async (code: string) => {
    try {
      const res = await verifyOTP(phone as string, code);

      if (res.verified) {
        router.replace("/home");
      }
    } catch {
      Alert.alert("Invalid OTP");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP</Text>

      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => (inputs.current[index] = ref)}
            style={styles.box}
            keyboardType="number-pad"
            maxLength={1}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    marginBottom: 30,
  },

  otpContainer: {
    flexDirection: "row",
  },

  box: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    marginHorizontal: 5,
    textAlign: "center",
    fontSize: 20,
  },
});