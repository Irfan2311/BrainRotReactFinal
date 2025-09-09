import { NativeModules, Platform } from "react-native";

type UsageStat = {
  packageName: string;
  appName: string;
  icon: string | null;
  usageTime: number;
};

interface UsageStatsModule {
  getUsageStatsWithAppInfo(start: number, end: number): Promise<UsageStat[]>;
}

const { UsageStats } = NativeModules;

const UsageStatsWrapper: UsageStatsModule = {
  async getUsageStatsWithAppInfo(start, end) {
    if (Platform.OS !== "android") {
      throw new Error("UsageStats is only supported on Android");
    }
    if (!UsageStats || !UsageStats.getUsageStatsWithAppInfo) {
      throw new Error("UsageStats native module not linked properly");
    }
    return await UsageStats.getUsageStatsWithAppInfo(start, end);
  },
};

export default UsageStatsWrapper;