import Foundation
import UIKit

// iOS Native Module example in Swift
// Expose to React Native using @objc and RCTPromiseResolveBlock
@objc(DeviceInfoModule)
class DeviceInfoModule: NSObject {

  @objc
  func getBatteryLevel(_ resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    UIDevice.current.isBatteryMonitoringEnabled = true
    let level = Int(UIDevice.current.batteryLevel * 100)
    resolve(level)
  }

  @objc
  func getDeviceInfo(_ resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    let info: [String: String] = [
      "brand": "Apple",
      "model": UIDevice.current.model,
      "systemVersion": UIDevice.current.systemVersion
    ]
    resolve(info)
  }

  @objc
  static func requiresMainQueueSetup() -> Bool {
    return false
  }
}
