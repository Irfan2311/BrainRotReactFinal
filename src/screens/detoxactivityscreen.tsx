import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";

const detoxActivities = [
  {
    title: "Meditation",
    description: "Take 10 minutes to close your eyes, breathe deeply, and relax your mind."
  },
  {
    title: "Go for a Walk",
    description: "Spend 20 minutes outside to refresh your mind and body."
  },
  {
    title: "Read a Book",
    description: "Replace screen time with 15–20 minutes of reading something you enjoy."
  },
  {
    title: "Digital Detox",
    description: "Stay off social media for an hour and do an offline activity instead."
  },
  {
    title: "Journaling",
    description: "Write down your thoughts, ideas, or gratitude list for the day."
  },
  {
    title: "Stretch & Exercise",
    description: "Do a quick 10-minute stretching or workout session to energize yourself."
  },
];

const DetoxSuggestionsScreen = ({ navigation }: any) => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Detox Suggestions</Text>

      <View style={styles.activities}>
        {detoxActivities.map((activity, index) => (
          <TouchableOpacity key={index} style={styles.activityCard}>
            <Text style={styles.activityTitle}>{activity.title}</Text>
            <Text style={styles.activityDescription}>{activity.description}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backBtnText}>Back to Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default DetoxSuggestionsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1b1b2f",
    padding: 20,
  },
  title: {
    textAlign: "center",
    fontSize: 22,
    color: "#ff6b6b",
    marginBottom: 30,
    fontWeight: "600",
  },
  activities: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 15, // for spacing between cards (supported in React Native 0.71+)
  },
  activityCard: {
    backgroundColor: "#3a3a6d",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    width: "48%", // two cards per row
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#fff",
  },
  activityDescription: {
    fontSize: 14,
    color: "#ccc",
  },
  backBtn: {
    backgroundColor: "#ff6b6b",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 20,
  },
  backBtnText: {
    color: "#fff",
    fontWeight: "600",
  },
});
