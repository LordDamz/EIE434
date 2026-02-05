import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Calculator from "./Calculator";
import NewsAggregator from "./NewsAggregator";
import PersonalBudgetApp from "./PersonalBudgetApp";
import SimpleTextEditor from "./SimpleTextEditor";
import WeightConverter from "./WeightConverter";

type ProjectName =
  | "home"
  | "calculator"
  | "news"
  | "budget"
  | "editor"
  | "weight";

export default function App() {
  const [currentProject, setCurrentProject] = useState<ProjectName>("home");

  const projects = [
    { name: "calculator", label: "Calculator", component: Calculator },
    { name: "news", label: "News Aggregator", component: NewsAggregator },
    { name: "budget", label: "Personal Budget", component: PersonalBudgetApp },
    { name: "editor", label: "Text Editor", component: SimpleTextEditor },
    { name: "weight", label: "Weight Converter", component: WeightConverter },
  ];

  const renderContent = () => {
    const project = projects.find((p) => p.name === currentProject);

    if (project) {
      const Component = project.component;
      return (
        <View style={styles.projectContainer}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.85}
            onPress={() => setCurrentProject("home")}
          >
            <Text style={styles.backButtonText}>← HOME</Text>
          </TouchableOpacity>
          <Component />
        </View>
      );
    }

    return (
      <ScrollView
        style={styles.homeScreen}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>PROJECT HUB</Text>
        <Text style={styles.subtitle}>Select a module</Text>

        <View style={styles.buttonGrid}>
          {projects.map((project) => (
            <TouchableOpacity
              key={project.name}
              style={styles.projectButton}
              activeOpacity={0.85}
              onPress={() => setCurrentProject(project.name as ProjectName)}
            >
              <Text style={styles.projectButtonText}>
                {project.label.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    );
  };

  return <View style={styles.screen}>{renderContent()}</View>;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#020617", // deep tech black-blue
  },

  homeScreen: {
    flex: 1,
    padding: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: 2,
    marginTop: 30,
    marginBottom: 6,
    textAlign: "center",
    color: "#38bdf8",
  },

  subtitle: {
    fontSize: 14,
    letterSpacing: 1.5,
    textAlign: "center",
    color: "#94a3b8",
    marginBottom: 30,
  },

  buttonGrid: {
    gap: 16,
  },

  projectButton: {
    paddingVertical: 22,
    borderRadius: 14,
    backgroundColor: "#0f172a",
    borderWidth: 1,
    borderColor: "#1e293b",
    alignItems: "center",

    // Android
    elevation: 6,

    // iOS
    shadowColor: "#38bdf8",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },

  projectButtonText: {
    color: "#e5e7eb",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 1.5,
  },

  projectContainer: {
    flex: 1,
  },

  backButton: {
    paddingVertical: 16,
    alignItems: "center",
    backgroundColor: "#020617",
    borderBottomWidth: 1,
    borderBottomColor: "#1e293b",
  },

  backButtonText: {
    color: "#38bdf8",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 2,
  },
});
