import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "expo-router";

export default function HomeScreen() {

  const router = useRouter();

  const [phone, setPhone] = useState("");

  const sendOTP = async () => {

  try {

    const res = await axios.post(
      "http://YOUR_IP:8000/send-otp",
      { phone: phone },
      {
        headers: {
          "x-api-key": "client_123456"
        }
      }
    );

    console.log(res.data);

    router.push({
      pathname: "/otp",
      params: { phone }
    });

  } catch (err) {

    console.log("ERROR:", err.response?.data || err.message);

    alert("Failed to send OTP");

  }

};

  return (

    <View style={{ flex:1, justifyContent:"center", padding:30 }}>

      <Text style={{ fontSize:22 }}>Enter Phone</Text>

      <TextInput
        placeholder="+919845255737"
        value={phone}
        onChangeText={setPhone}
        style={{
          borderWidth:1,
          padding:10,
          marginVertical:20
        }}
      />

      <Button title="Send OTP" onPress={sendOTP} />

    </View>

  );

}