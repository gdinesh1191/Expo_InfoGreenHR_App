import * as Location from "expo-location";
import { PermissionsAndroid, Platform } from "react-native";
import BackgroundService from "react-native-background-actions";
import { insertLocation } from "./locationDb";

export {
  getAllLocations,
  getLocationsByDate,
  exportLocationsAsJson,
  pruneLocationsOlderThanOneWeek,
} from "./locationDb";
export type { LocationRow, LocationJsonItem } from "./locationDb";


const sleep = (time: any) =>
  new Promise((resolve) => setTimeout(() => resolve(void 0), time));

const formatTimestamp = (ms: number) => {
  const date = new Date(ms);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  const hour24 = date.getHours();
  const ampm = hour24 >= 12 ? "PM" : "AM";
  const hour12 = String(hour24 % 12 || 12).padStart(2, "0");
  return `${year}/${month}/${day} ${hour12}:${minutes}:${seconds} ${ampm}`;
};

const fetchAndLogLocation = async () => {
  try {
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    const { latitude, longitude } = location.coords;
    const date_time = formatTimestamp(location.timestamp);

    await insertLocation(latitude, longitude, date_time);

    console.log("Background location saved:", {
      latitude,
      longitude,
      date_time,
    });
  } catch (err) {
    console.error("Failed to get background location:", err);
  }
};

const requestLocationPermissions = async (): Promise<boolean> => {
  if (Platform.OS !== "android") {
    return true;
  }

  try {
    // 1) Foreground location (required before background on Android 10+)
    const foregroundGranted = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
    ]);

    const fineGranted =
      foregroundGranted[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] ===
      PermissionsAndroid.RESULTS.GRANTED;
    const coarseGranted =
      foregroundGranted[
        PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION
      ] === PermissionsAndroid.RESULTS.GRANTED;

    if (!fineGranted && !coarseGranted) {
      console.warn("Foreground location permission denied");
      return false;
    }

    // 2) Background location (Android 10 / API 29+)
    // Must be requested after fine/coarse is granted
    if (Platform.Version >= 29) {
      const backgroundGranted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
        {
          title: "Background Location Permission",
          message:
            "Allow location access all the time so tracking can continue in the background.",
          buttonNeutral: "Ask Me Later",
          buttonNegative: "Cancel",
          buttonPositive: "OK",
        }
      );

      if (backgroundGranted !== PermissionsAndroid.RESULTS.GRANTED) {
        console.warn("Background location permission denied");
        return false;
      }
    }

    // FOREGROUND_SERVICE_LOCATION is a normal (install-time) permission
    // declared in AndroidManifest.xml — no runtime prompt on Android.
    return true;
  } catch (err) {
    console.error("Error requesting location permissions:", err);
    return false;
  }
};

const locationTask = async (taskData: any) => {
  const { delay } = taskData;
  console.log("Location task started. Interval:", delay, "ms");

  await new Promise(async (resolve) => {
    while (BackgroundService.isRunning()) {
      await fetchAndLogLocation();
      await sleep(delay);
    }
    resolve(void 0);
  });
};

const taskConfig = {
  taskName: "locationTask",
  taskTitle: "Location",
  taskDesc: "Your location is being tracked",
  taskIcon: {
    name: "ic_stat_onesignal_default",
    type: "drawable",
    package: "com.svsfhr.app",
  },
  color: "#009333",
  parameters: {
    delay: 60000,
  },
  allowExecutionInForeground: true,
};

export const startLocationService = async () => {
  try {
    if (BackgroundService.isRunning()) {
      console.log("Background Service already running");
      return;
    }

    const hasPermission = await requestLocationPermissions();
    if (!hasPermission) {
      console.warn("Cannot start location service without location permissions");
      return;
    }

    await BackgroundService.start(
      (taskdata: any) => locationTask(taskdata),
      taskConfig
    );
    console.log("Background Service started");
  } catch (err: any) {
    console.error(err);
  }
};

export const stopLocationService = async () => {
  if (BackgroundService.isRunning()) {
    await BackgroundService.stop();
    console.log("Background task stopped.");
  }
};
