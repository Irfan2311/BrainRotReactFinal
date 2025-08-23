package com.brainrotmobilenew;

import android.app.usage.UsageStats;
import android.app.usage.UsageStatsManager;
import android.content.Context;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.BitmapDrawable;
import android.graphics.drawable.Drawable;
import android.os.Build;
import android.util.Base64;
import android.util.Log;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import com.facebook.react.bridge.WritableArray;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.WritableNativeArray;
import com.facebook.react.bridge.WritableNativeMap;

import java.io.ByteArrayOutputStream;
import java.util.List;

public class UsageStatsModule extends ReactContextBaseJavaModule {

    private final ReactApplicationContext reactContext;

    public UsageStatsModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
    }

    @Override
    public String getName() {
        return "UsageStats";
    }

    @ReactMethod
    public void getUsageStatsWithAppInfo(double startTime, double endTime, Promise promise) {
        long startMillis = (long) startTime;
        long endMillis = (long) endTime;

        Log.d("UsageStatsModule", "getUsageStatsWithAppInfo called");

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            UsageStatsManager usageStatsManager = (UsageStatsManager) reactContext.getSystemService(Context.USAGE_STATS_SERVICE);
            PackageManager packageManager = reactContext.getPackageManager();

            if (usageStatsManager == null) {
                promise.reject("NO_SERVICE", "UsageStatsManager not available");
                return;
            }

            List<UsageStats> usageStatsList = usageStatsManager.queryUsageStats(UsageStatsManager.INTERVAL_DAILY, startMillis, endMillis);

            if (usageStatsList != null && !usageStatsList.isEmpty()) {
                WritableArray resultArray = new WritableNativeArray();

                for (UsageStats usageStats : usageStatsList) {
                    String packageName = usageStats.getPackageName();
                    long usageTime = usageStats.getTotalTimeInForeground();

                    String appName;
                    String iconBase64 = null;
                    try {
                        appName = packageManager.getApplicationLabel(packageManager.getApplicationInfo(packageName, 0)).toString();

                        Drawable iconDrawable = packageManager.getApplicationIcon(packageName);
                        if (iconDrawable != null) {
                            Bitmap bitmap = drawableToBitmap(iconDrawable);
                            iconBase64 = bitmapToBase64(bitmap);
                        }
                    } catch (Exception e) {
                        appName = packageName;
                    }

                    WritableMap item = new WritableNativeMap();
                    item.putString("packageName", packageName);
                    item.putString("appName", appName);
                    item.putString("icon", iconBase64);
                    item.putDouble("usageTime", usageTime);

                    resultArray.pushMap(item);
                }
                promise.resolve(resultArray);
            } else {
                promise.reject("NO_DATA", "No usage data available. Possibly permission not granted.");
            }
        } else {
            promise.reject("UNSUPPORTED", "UsageStats API requires Android Lollipop or newer.");
        }
    }

    private Bitmap drawableToBitmap(Drawable drawable) {
        if (drawable instanceof BitmapDrawable) {
            return ((BitmapDrawable) drawable).getBitmap();
        }
        Bitmap bitmap = Bitmap.createBitmap(drawable.getIntrinsicWidth(), drawable.getIntrinsicHeight(),
                Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(bitmap);
        drawable.setBounds(0, 0, canvas.getWidth(), canvas.getHeight());
        drawable.draw(canvas);
        return bitmap;
    }

    private String bitmapToBase64(Bitmap bitmap) {
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        bitmap.compress(Bitmap.CompressFormat.PNG, 100, byteArrayOutputStream);
        byte[] byteArray = byteArrayOutputStream.toByteArray();
        return Base64.encodeToString(byteArray, Base64.NO_WRAP);
    }
}
