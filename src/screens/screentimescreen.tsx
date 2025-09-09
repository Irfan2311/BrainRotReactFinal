import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { PieChart } from "react-native-chart-kit";
import Svg, { Path, Line } from "react-native-svg";

const { width } = Dimensions.get("window");

const scores = [85, 72, 70, 50, 35, 90, 60];
const appUsage = {
  Instagram: 3,
  YouTube: 2.25,
  WhatsApp: 1.5,
  Gaming: 4,
  Facebook: 2,
};
const focusScore = 15;
const distractionScore = 80;
const categoryData = [
  { name: "Social", population: 5, color: "#ff6b6b", legendFontColor: "#fff", legendFontSize: 14 },
  { name: "Entertainment", population: 3, color: "#4cd137", legendFontColor: "#fff", legendFontSize: 14 },
  { name: "Communication", population: 2, color: "#00a8ff", legendFontColor: "#fff", legendFontSize: 14 },
  { name: "Gaming", population: 4, color: "#fbc531", legendFontColor: "#fff", legendFontSize: 14 },
];

const getColor = (value: number) => {
  let r = 0, g = 0, b = 0;
  if (value <= 20) { r = Math.round((value/20)*128); g = 255; }
  else if (value <= 40) { r = 128 + Math.round(((value-20)/20)*127); g = 255; }
  else if (value <= 60) { r = 255; g = 255 - Math.round(((value-40)/20)*128); }
  else if (value <= 80) { r = 255; g = 127 - Math.round(((value-60)/20)*127); }
  else { r = 255; g = 0; }
  return `rgb(${r},${g},${b})`;
};

const getFocusColor = (v: number) => {
  let r=0, g=0, b=0;
  if(v<=20){r=255;g=0;}
  else if(v<=40){r=255;g=127;}
  else if(v<=60){r=255;g=255;}
  else if(v<=80){r=127;g=255;}
  else{r=0;g=255;}
  return `rgb(${r},${g},${b})`;
};

const getDistractionColor = (v: number) => {
  let r=0, g=0, b=0;
  if(v<=20){r=0;g=255;}
  else if(v<=40){r=127;g=255;}
  else if(v<=60){r=255;g=255;}
  else if(v<=80){r=255;g=127;}
  else{r=255;g=0;}
  return `rgb(${r},${g},${b})`;
};

const Meter = ({ score, label }: { score: number; label: string }) => {
  const totalLength = 330;
  const filled = totalLength * (1 - score/100);
  const angle = -90 + (score/100)*180;

  return (
    <View style={styles.meter}>
      <Svg width={250} height={125} viewBox="0 0 250 125">
        <Path d="M20,125 A105,105 0 0,1 230,125" stroke="rgba(255,255,255,0.2)" strokeWidth={20} fill="none"/>
        <Path d="M20,125 A105,105 0 0,1 230,125" stroke={getColor(score)} strokeWidth={20} fill="none" strokeDasharray="330" strokeDashoffset={filled}/>
        <Line x1="125" y1="125" x2="125" y2="30" stroke="white" strokeWidth={4} strokeLinecap="round" rotation={angle} originX={125} originY={125}/>
      </Svg>
      <Text style={styles.scoreValue}>{score}</Text>
      <Text>{label}</Text>
    </View>
  );
};

const ScreenTimeScreen = ({ navigation }: any) => {
  const mostUsed = Object.entries(appUsage).sort((a, b) => b[1] - a[1])[0];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Screen Time & App Usage</Text>

      <Text style={styles.sectionTitle}>Screen Time</Text>
      <View style={styles.metersGrid}>
        <Meter score={scores[0]} label="Today" />
        <Meter score={scores[1]} label="This Week" />
      </View>

      <Text style={styles.sectionTitle}>App Usage</Text>
      <View style={styles.metersGrid}>
        {Object.keys(appUsage).map((app, i) => (
          <Meter key={i} score={scores[i+2] || 50} label={app} />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Focus & Distraction</Text>
      <View style={styles.statusGrid}>
        <View style={[styles.statusItem, {backgroundColor: getFocusColor(focusScore)}]}>
          <Text style={styles.statusLabel}>Focus</Text>
          <Text style={styles.statusValue}>{focusScore}%</Text>
        </View>
        <View style={[styles.statusItem, {backgroundColor: getDistractionColor(distractionScore)}]}>
          <Text style={styles.statusLabel}>Distraction</Text>
          <Text style={styles.statusValue}>{distractionScore}%</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Most Used App</Text>
      <View style={styles.mostUsed}>
        <Text>{`${mostUsed[0]} - ${mostUsed[1]}h`}</Text>
      </View>

      <Text style={styles.sectionTitle}>App Category Breakdown</Text>
      <PieChart
        data={categoryData}
        width={width * 0.8}
        height={220}
        chartConfig={{
          backgroundColor: "#1b1b2f",
          backgroundGradientFrom: "#2a2a4d",
          backgroundGradientTo: "#2a2a4d",
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
        }}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        center={[0,0]}
        absolute
      />

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={{color:"#fff", fontWeight:"600"}}>Back to Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ScreenTimeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f2027", padding: 20 },
  title: { textAlign: "center", fontSize: 22, color: "#ff6b6b", marginBottom: 30, fontWeight: "600" },
  sectionTitle: { fontSize: 18, color: "#fffa", marginBottom: 20 },
  metersGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-around", marginBottom: 40 },
  meter: { alignItems: "center", marginBottom: 20 },
  scoreValue: { fontSize: 22, fontWeight: "bold", marginTop: 8, color: "#fff" },
  statusGrid: { flexDirection: "row", justifyContent: "center", flexWrap: "wrap", gap: 20, marginBottom: 40 },
  statusItem: { flex: 1, minWidth: 120, padding: 15, borderRadius: 12, alignItems: "center" },
  statusLabel: { fontSize: 16, marginBottom: 10, color: "#fff" },
  statusValue: { fontSize: 22, fontWeight: "600", color: "#fff" },
  mostUsed: { backgroundColor: "#ff6b6b", padding: 20, borderRadius: 12, alignItems: "center", marginBottom: 40 },
  backBtn: { backgroundColor: "#ff6b6b", padding: 10, borderRadius: 8, alignItems: "center", marginVertical: 20 }
});
