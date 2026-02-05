import React, { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const Calculator = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState<number | string>("");

  const calculate = (operation: string) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setResult("Invalid input");
      return;
    }

    switch (operation) {
      case "+":
        setResult(a + b);
        break;
      case "-":
        setResult(a - b);
        break;
      case "*":
        setResult(a * b);
        break;
      case "/":
        setResult(b !== 0 ? a / b : "Error");
        break;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>CALCULATOR</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        inputMode="decimal"
        value={num1}
        onChangeText={setNum1}
        placeholder="INPUT A"
        placeholderTextColor="#64748b"
      />

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        inputMode="decimal"
        value={num2}
        onChangeText={setNum2}
        placeholder="INPUT B"
        placeholderTextColor="#64748b"
      />

      <View style={styles.buttons}>
        <View style={styles.buttonWrapper}>
          <Button title="+" onPress={() => calculate("+")} />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="−" onPress={() => calculate("-")} />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="×" onPress={() => calculate("*")} />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="÷" onPress={() => calculate("/")} />
        </View>
      </View>

      <View style={styles.resultBox}>
        <Text style={styles.resultLabel}>OUTPUT</Text>
        <Text style={styles.resultValue}>{result === "" ? "--" : result}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 28,
    marginHorizontal: 20,
    backgroundColor: "#020617",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#1e293b",

    // Android
    elevation: 8,

    // iOS
    shadowColor: "#38bdf8",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 14,

    marginBottom: 28,
  },

  header: {
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: 2,
    color: "#38bdf8",
    textAlign: "center",
    marginBottom: 24,
  },

  input: {
    height: 54,
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 18,
    backgroundColor: "#020617",
    color: "#e5e7eb",
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 20,
  },

  buttonWrapper: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#38bdf8",
  },

  resultBox: {
    marginTop: 12,
    paddingVertical: 18,
    borderRadius: 12,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#22d3ee",
    alignItems: "center",
  },

  resultLabel: {
    fontSize: 12,
    letterSpacing: 2,
    color: "#67e8f9",
    marginBottom: 6,
  },

  resultValue: {
    fontSize: 26,
    fontWeight: "700",
    color: "#22d3ee",
  },
});

export default Calculator;
