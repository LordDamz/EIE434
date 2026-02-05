import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const SimpleTextEditor = () => {
  const [text, setText] = useState("");
  const [savedText, setSavedText] = useState("");

  const saveText = () => setSavedText(text);
  const clearText = () => {
    setText("");
    setSavedText("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        multiline
        value={text}
        onChangeText={setText}
        placeholder="Type your text here..."
        placeholderTextColor="#6b7280"
      />

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.primaryButton} onPress={saveText}>
          <Text style={styles.buttonText}>SAVE</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={clearText}>
          <Text style={styles.buttonText}>CLEAR</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>Saved Text:</Text>
        <Text style={styles.resultText}>{savedText || "--"}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 22,
    marginHorizontal: 18,
    marginBottom: 28,
    borderRadius: 20,
    backgroundColor: "#0b0f1a",

    elevation: 8,
    shadowColor: "#22d3ee",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
  },

  input: {
    minHeight: 100,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 18,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1f2937",
    color: "#f9fafb",
    textAlignVertical: "top",
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 14,
  },

  primaryButton: {
    flex: 1,
    backgroundColor: "#22d3ee",
    paddingVertical: 14,
    borderRadius: 14,
    marginRight: 10,
    alignItems: "center",
  },

  secondaryButton: {
    flex: 1,
    backgroundColor: "#111827",
    paddingVertical: 14,
    borderRadius: 14,
    marginLeft: 10,
    borderWidth: 1,
    borderColor: "#22d3ee",
    alignItems: "center",
  },

  buttonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#020617",
    letterSpacing: 1,
  },

  resultCard: {
    marginTop: 20,
    padding: 16,
    borderRadius: 14,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#22d3ee",
  },

  resultLabel: {
    fontSize: 12,
    color: "#94a3b8",
    letterSpacing: 1.2,
    marginBottom: 6,
  },

  resultText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#22d3ee",
  },
});

export default SimpleTextEditor;
