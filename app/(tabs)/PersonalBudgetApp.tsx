import React, { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface Expense {
  id: number;
  desc: string;
  amount: number;
}

const PersonalBudgetApp = () => {
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    setBalance(income - totalExpenses);
  }, [income, expenses]);

  const addExpense = () => {
    if (description && amount) {
      setExpenses([
        ...expenses,
        { id: Date.now(), desc: description, amount: parseFloat(amount) },
      ]);
      setDescription("");
      setAmount("");
    }
  };

  const fetchBankTransactions = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );
      const data = await response.json();

      const newExpenses = data.slice(0, 3).map((item: any, index: number) => ({
        id: Date.now() + index,
        desc: `Transaction ${item.id}`,
        amount: Math.random() * 100,
      }));

      setExpenses((prev) => [...prev, ...newExpenses]);
    } catch (error) {
      console.error(error);
    }
  };

  const renderExpense = ({ item }: { item: Expense }) => (
    <View style={styles.expenseItem}>
      <Text style={styles.expenseDesc}>{item.desc}</Text>
      <Text style={styles.expenseAmount}>₦{item.amount.toFixed(2)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BUDGET DASHBOARD</Text>

      <TextInput
        style={styles.input}
        placeholder="MONTHLY INCOME (₦)"
        placeholderTextColor="#6b7280"
        keyboardType="numeric"
        value={income.toString()}
        onChangeText={(text) => setIncome(parseFloat(text) || 0)}
      />

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>CURRENT BALANCE</Text>
        <Text style={styles.balanceValue}>₦{balance.toFixed(2)}</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="EXPENSE DESCRIPTION"
        placeholderTextColor="#6b7280"
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        style={styles.input}
        placeholder="EXPENSE AMOUNT (₦)"
        placeholderTextColor="#6b7280"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.primaryButton} onPress={addExpense}>
          <Text style={styles.buttonText}>ADD EXPENSE</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={fetchBankTransactions}
        >
          <Text style={styles.buttonText}>SYNC BANK</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderExpense}
        style={styles.expenseList}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 22,
    marginHorizontal: 18,
    marginBottom: 28,
    borderRadius: 22,
    backgroundColor: "#0b0f1a",

    elevation: 10,
    shadowColor: "#22d3ee",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 20,
    color: "#22d3ee",
    letterSpacing: 2,
  },

  input: {
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 14,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1f2937",
    color: "#f9fafb",
  },

  balanceCard: {
    backgroundColor: "#020617",
    borderRadius: 16,
    paddingVertical: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#22d3ee",
    alignItems: "center",
  },

  balanceLabel: {
    fontSize: 12,
    color: "#94a3b8",
    letterSpacing: 1.2,
    marginBottom: 6,
  },

  balanceValue: {
    fontSize: 26,
    fontWeight: "800",
    color: "#22d3ee",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 16,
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

  expenseList: {
    marginTop: 12,
  },

  expenseItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1f2937",
  },

  expenseDesc: {
    fontSize: 15,
    color: "#e5e7eb",
  },

  expenseAmount: {
    fontSize: 15,
    fontWeight: "700",
    color: "#f87171",
  },
});

export default PersonalBudgetApp;
