// components/OtpInput.tsx
import { forwardRef } from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";

type OtpInputProps = TextInputProps;

export const OtpInput = forwardRef<TextInput, OtpInputProps>((props, ref) => {
  return (
    <TextInput
      ref={ref}
      style={styles.box}
      keyboardType="number-pad"
      maxLength={1}
      placeholderTextColor="#6b7280"
      {...props}
    />
  );
});

const styles = StyleSheet.create({
  box: {
    width: 50,
    height: 56,
    borderWidth: 1,
    borderColor: "#4f46e5",
    borderRadius: 12,
    marginHorizontal: 6,
    backgroundColor: "#020617", // dark card
    color: "#f9fafb",           // light text
    textAlign: "center",
    fontSize: 20,
    shadowColor: "#2563eb",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 4,
  },
});