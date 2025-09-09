import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../navigation/types"; // adjust the path

// 👇 Define navigation prop type
type HomeScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Home"
>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.hero}>
        {/* <Image
          source={require("../../assets/brain.jpg")}
          style={styles.heroImage}
        /> */}
        <Text style={styles.heroTitle}>Welcome back, John!</Text>
        <Text style={styles.heroSubtitle}>
          Track your focus, screen time, and daily scores all in one place.
        </Text>
      </View>

      {/* Dashboard Cards */}
      <View style={styles.cardRow}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("MonthlyScore")}
        >
          <Text style={styles.cardTitle}>Monthly Score</Text>
          <Text style={styles.cardScore}>85</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("DailyScore")}
        >
          <Text style={styles.cardTitle}>Daily Score & Stats</Text>
          <Text style={styles.cardScore}>7.5</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.cardRow}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("ScreenTime")}
        >
          <Text style={styles.cardTitle}>Screen Time & App Usage</Text>
          <Text style={styles.cardSubtitle}>Today: 3h 45m</Text>
          <Text style={styles.cardSubtitle}>Instagram (1h 20m)</Text>
        </TouchableOpacity>
      </View>

      {/* Detox Suggestions */}
      <TouchableOpacity
        style={styles.detoxCard}
        onPress={() => navigation.navigate("Detox")}
      >
        <Text style={styles.detoxTitle}>Detox Suggestions</Text>
        <Text style={styles.detoxItem}>• Go for a 10-min walk</Text>
        <Text style={styles.detoxItem}>• Avoid phone before bed</Text>
        <Text style={styles.detoxItem}>• Read a book for 20 minutes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f2027",
    padding: 15,
  },
  hero: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 15,
    marginBottom: 20,
  },
  heroImage: {
    width: 120,
    height: 120,
    marginBottom: 10,
    resizeMode: "contain",
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },
  heroSubtitle: {
    fontSize: 14,
    color: "#ddd",
    textAlign: "center",
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  card: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
    marginHorizontal: 5,
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 10,
    textDecorationLine: "underline",
  },
  cardScore: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },
  cardSubtitle: {
    fontSize: 12,
    color: "#ccc",
  },
  detoxCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 15,
    padding: 15,
    marginTop: 10,
  },
  detoxTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 10,
    textDecorationLine: "underline",
  },
  detoxItem: {
    fontSize: 14,
    color: "#ddd",
    marginBottom: 5,
  },
});
