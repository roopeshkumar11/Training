package com.app

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.BatteryManager
import android.os.Build
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.modules.core.DeviceEventManagerModule

class DeviceInfoModule(private val reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext) {

  private var batteryReceiver: BroadcastReceiver? = null

  // Name used in JavaScript: NativeModules.DeviceInfoModule
  override fun getName(): String = "DeviceInfoModule"

  // 1. Get current battery percentage
  @ReactMethod
  fun getBatteryLevel(promise: Promise) {
    try {
      val bm = reactContext.getSystemService(Context.BATTERY_SERVICE) as BatteryManager
      val level = bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)
      promise.resolve(level)
    } catch (e: Exception) {
      promise.reject("BATTERY_ERROR", e.message)
    }
  }

  // 2. Get device information (Brand, Model, Android Version)
  @ReactMethod
  fun getDeviceInfo(promise: Promise) {
    try {
      val info = Arguments.createMap().apply {
        putString("brand", Build.BRAND)
        putString("model", Build.MODEL)
        putString("systemVersion", Build.VERSION.RELEASE)
      }
      promise.resolve(info)
    } catch (e: Exception) {
      promise.reject("DEVICE_INFO_ERROR", e.message)
    }
  }

  // 3. Native Event Emitter: Listen to battery changes and send events to JS
  @ReactMethod
  fun startBatteryListener() {
    if (batteryReceiver != null) return

    batteryReceiver = object : BroadcastReceiver() {
      override fun onReceive(context: Context?, intent: Intent?) {
        val level = intent?.getIntExtra(BatteryManager.EXTRA_LEVEL, -1) ?: -1
        val scale = intent?.getIntExtra(BatteryManager.EXTRA_SCALE, -1) ?: -1
        if (level >= 0 && scale > 0) {
          val percentage = (level * 100) / scale
          reactContext
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit("onBatteryChange", percentage)
        }
      }
    }

    val filter = IntentFilter(Intent.ACTION_BATTERY_CHANGED)
    reactContext.registerReceiver(batteryReceiver, filter)
  }

  @ReactMethod
  fun stopBatteryListener() {
    batteryReceiver?.let {
      try {
        reactContext.unregisterReceiver(it)
      } catch (_: Exception) {}
      batteryReceiver = null
    }
  }

  // Required by React Native NativeEventEmitter
  @ReactMethod
  fun addListener(eventName: String) {}

  @ReactMethod
  fun removeListeners(count: Int) {}
}
