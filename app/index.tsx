import { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { useRouter } from "expo-router";
import { sendOTP } from "../services/api";

export default function Index() {

  const [phone, setPhone] = useState("");
  const router = useRouter();

  const handleSendOTP = async () => {
    try {

      console.log("Sending OTP...");

      const res = await sendOTP(phone);

      console.log("Response:", res);

      router.push({
        pathname: "/otp",
        params: { phone }
      });

    } catch (error) {

      console.log("ERROR:", error);

      Alert.alert("Error", "Failed to send OTP");

    }
  };

  return (
    <View style={{ padding: 40 }}>

      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        Enter Phone Number
      </Text>

      <TextInput
        placeholder="+919876543210"
        value={phone}
        onChangeText={setPhone}
        style={{
          borderWidth: 1,
          padding: 12,
          marginBottom: 20
        }}
      />

      <Button
        title="SEND OTP"
        onPress={handleSendOTP}
      />

    </View>
  );
}