// DailyScoreScreen.js
import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import Svg, { Path, Line } from "react-native-svg";
import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  Home: undefined;
  // add other screens here if needed
};

export default function DailyScoreScreen() {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList, 'Home'>>();

  const score = 90;
  const maxScore = 100;

  // Gauge values
  const totalLength = 330;
  const filled = totalLength * (1 - score / maxScore);
  const angle = -90 + (score / maxScore) * 180;

  // Color interpolation
  const getColor = (value: number) => {
    let r, g, b = 0;
    if (value <= 20) {
      r = Math.round((value / 20) * 128);
      g = 255;
    } else if (value <= 40) {
      r = 128 + Math.round(((value - 20) / 20) * 127);
      g = 255;
    } else if (value <= 60) {
      r = 255;
      g = 255 - Math.round(((value - 40) / 20) * 128);
    } else if (value <= 80) {
      r = 255;
      g = 127 - Math.round(((value - 60) / 20) * 127);
    } else {
      r = 255;
      g = 0;
    }
    return `rgb(${r},${g},${b})`;
  };

  const weeklyData = [
    { day: "Mon", value: 40 },
    { day: "Tue", value: 60 },
    { day: "Wed", value: 75 },
    { day: "Thu", value: 90 },
    { day: "Fri", value: 82 },
    { day: "Sat", value: 70 },
    { day: "Sun", value: 65 },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.dashboard}>
        <Text style={styles.title}>Daily Score & Stats</Text>

        {/* Gauge */}
        <View style={styles.meter}>
          <Svg width={250} height={125} viewBox="0 0 250 125">
            <Path
              d="M20,125 A105,105 0 0,1 230,125"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth={20}
              fill="none"
            />
            <Path
              d="M20,125 A105,105 0 0,1 230,125"
              stroke={getColor(score)}
              strokeWidth={20}
              fill="none"
              strokeDasharray={totalLength}
              strokeDashoffset={filled}
            />
            <Line
              x1={125}
              y1={125}
              x2={125}
              y2={30}
              stroke="white"
              strokeWidth={4}
              strokeLinecap="round"
              transform={`rotate(${angle} 125 125)`}
            />
          </Svg>
          <Text style={styles.scoreValue}>{score}</Text>
        </View>

        {/* Status Overview */}
        <View style={styles.status}>
          <View style={styles.statusItem}><Text style={styles.statusText}><Text style={styles.bold}>92%</Text>{"\n"}Completion</Text></View>
          <View style={styles.statusItem}><Text style={styles.statusText}><Text style={styles.bold}>23/25</Text>{"\n"}Tasks Done</Text></View>
          <View style={styles.statusItem}><Text style={styles.statusText}><Text style={styles.bold}>88%</Text>{"\n"}Accuracy</Text></View>
          <View style={styles.statusItem}><Text style={styles.statusText}><Text style={styles.bold}>4.5h</Text>{"\n"}Time Spent</Text></View>
        </View>

        {/* Weekly Performance */}
        <View style={styles.history}>
          <Text style={styles.historyTitle}>Weekly Performance</Text>
          <View style={styles.bars}>
            {weeklyData.map((item, idx) => (
              <View
                key={idx}
                style={[
                  styles.bar,
                  {
                    height: `${item.value}%`,
                    backgroundColor: getColor(item.value),
                  },
                ]}
              >
                <Text style={styles.barLabel}>{item.day}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.backBtnText}>Back to Dashboard</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#0f2027",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  dashboard: {
    width: "100%",
    maxWidth: 800,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  meter: { alignItems: "center", marginBottom: 20 },
  scoreValue: { fontSize: 40, fontWeight: "bold", marginTop: 10, color: "#fff" },
  status: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statusItem: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 10,
    padding: 12,
    width: "48%",
    marginBottom: 10,
  },
  statusText: { color: "#fff", textAlign: "center" },
  bold: { fontWeight: "700" },
  history: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 10,
    padding: 12,
  },
  historyTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 10,
  },
  bars: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: 120,
  },
  bar: {
    flex: 1,
    marginHorizontal: 3,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  barLabel: { fontSize: 12, color: "#ccc", marginBottom: -18 },
  backBtn: {
    marginTop: 30,
    backgroundColor: "#ff6b6b",
    paddingVertical: 12,
    borderRadius: 8,
    alignSelf: "center",
    width: 180,
  },
  backBtnText: {
    textAlign: "center",
    fontWeight: "600",
    color: "#fff",
    fontSize: 16,
  },
});