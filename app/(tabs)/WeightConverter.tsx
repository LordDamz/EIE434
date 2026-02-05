import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const WeightConverter = () => {
  const [kg, setKg] = useState("");
  const pounds = kg ? (parseFloat(kg) * 2.20462).toFixed(2) : "";

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter weight in Kg:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={kg}
        onChangeText={setKg}
        placeholder="0"
        placeholderTextColor="#6b7280"
      />
      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>Weight in Pounds:</Text>
        <Text style={styles.resultText}>{pounds || "--"} lbs</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 22,
    marginHorizontal: 18,
    marginTop: 20,
    marginBottom: 28,
    backgroundColor: "#0b0f1a",
    borderRadius: 20,

    elevation: 8,
    shadowColor: "#22d3ee",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#94a3b8",
    marginBottom: 12,
    letterSpacing: 0.5,
  },

  input: {
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1f2937",
    color: "#f9fafb",
  },

  resultCard: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#22d3ee",
  },

  resultLabel: {
    fontSize: 12,
    color: "#94a3b8",
    marginBottom: 6,
    letterSpacing: 1,
  },

  resultText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#22d3ee",
  },
});

export default WeightConverter;
