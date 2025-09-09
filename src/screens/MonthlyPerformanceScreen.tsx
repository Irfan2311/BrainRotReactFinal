import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import Svg, { Circle } from "react-native-svg";

type SpeedometerProps = {
  score: number;
  label: string;
};

const Speedometer = ({ score, label }: SpeedometerProps) => {
  const radius = 80;
  const strokeWidth = 15;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  return (
    <View style={styles.speedometer}>
      <Svg width={2 * radius} height={2 * radius}>
        <Circle
          cx={radius}
          cy={radius}
          r={radius}
          stroke="#333"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={radius}
          cy={radius}
          r={radius}
          stroke="url(#grad)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${progress}, ${circumference}`}
          strokeLinecap="round"
          fill="none"
          rotation="-90"
          originX={radius}
          originY={radius}
        />
      </Svg>
      <View style={styles.scoreDisplay}>
        <Text style={styles.scoreValue}>{score}</Text>
        <Text style={styles.scoreLabel}>{label}</Text>
      </View>
    </View>
  );
};

import type { StackNavigationProp } from '@react-navigation/stack';

type MonthlyPerformanceScreenProps = {
  navigation: StackNavigationProp<any>;
};

const MonthlyPerformanceScreen = ({ navigation }: MonthlyPerformanceScreenProps) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.dashboard}>
        <Text style={styles.header}>📊 Monthly Performance Dashboard</Text>

        {/* Meters */}
        <View style={styles.metersRow}>
          <Speedometer score={87} label="Monthly Score" />
          <Speedometer score={85} label="Productivity" />
          <Speedometer score={78} label="Consistency" />
          <Speedometer score={92} label="Goal Completion" />
        </View>

        {/* Status Panel */}
        <View style={styles.statusPanel}>
          <Text style={styles.panelTitle}>Monthly Overview</Text>
          <View style={styles.statusGrid}>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Tasks Completed</Text>
              <Text style={styles.statusValue}>
                128 <Text style={{ color: "#4cd964" }}>↑</Text>
              </Text>
            </View>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Avg. Daily Score</Text>
              <Text style={styles.statusValue}>84</Text>
            </View>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Goals Achieved</Text>
              <Text style={styles.statusValue}>12/15</Text>
            </View>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Time Invested</Text>
              <Text style={styles.statusValue}>98h</Text>
            </View>
            <View style={[styles.statusItem, { width: "100%" }]}>
              <Text style={styles.statusLabel}>Monthly Performance Trend</Text>
              <Text style={styles.statusValue}>
                Improving <Text style={{ color: "#4cd964" }}>↑</Text>
              </Text>
            </View>
          </View>
        </View>

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backBtnText}>Back to Dashboard</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MonthlyPerformanceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f2027",
  },
  dashboard: {
    padding: 20,
    alignItems: "center",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.2)",
    paddingBottom: 10,
  },
  metersRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 20,
    marginBottom: 30,
  },
  speedometer: {
    width: 180,
    height: 180,
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },
  scoreDisplay: {
    position: "absolute",
    alignItems: "center",
  },
  scoreValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "white",
  },
  scoreLabel: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
  },
  statusPanel: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  panelTitle: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    color: "white",
    marginBottom: 15,
  },
  statusGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statusItem: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  statusLabel: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginBottom: 5,
  },
  statusValue: {
    fontSize: 22,
    fontWeight: "600",
    color: "white",
  },
  backBtn: {
    backgroundColor: "#ff6b6b",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 10,
  },
  backBtnText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});
