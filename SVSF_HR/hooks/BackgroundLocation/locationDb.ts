import { File, Paths } from "expo-file-system";
import * as SQLite from "expo-sqlite";

export type LocationRow = {
  id: number;
  latitude: number;
  longitude: number;
  date_time: string;
};

export type LocationJsonItem = {
  latitude: number;
  longitude: number;
  date_time: string;
};

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

/** Matches the date portion of formatTimestamp: YYYY/MM/DD */
export const formatDatePrefix = (date: Date = new Date()) => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${year}/${month}/${day}`;
};

const getDb = async () => {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync("locations.db");
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS locations (
          id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
          latitude REAL NOT NULL,
          longitude REAL NOT NULL,
          date_time TEXT NOT NULL
        );
      `);
      return db;
    })();
  }
  return dbPromise;
};

export const insertLocation = async (
  latitude: number,
  longitude: number,
  date_time: string
) => {
  const db = await getDb();
  await db.runAsync(
    "INSERT INTO locations (latitude, longitude, date_time) VALUES (?, ?, ?)",
    [latitude, longitude, date_time]
  );
};

export const getAllLocations = async (): Promise<LocationRow[]> => {
  const db = await getDb();
  return db.getAllAsync<LocationRow>(
    "SELECT id, latitude, longitude, date_time FROM locations ORDER BY id ASC"
  );
};

export const getLocationsByDate = async (
  datePrefix: string = formatDatePrefix()
): Promise<LocationRow[]> => {
  const db = await getDb();
  return db.getAllAsync<LocationRow>(
    "SELECT id, latitude, longitude, date_time FROM locations WHERE date_time LIKE ? ORDER BY id ASC",
    [`${datePrefix}%`]
  );
};

/**
 * Deletes location rows older than 7 days (keeps the last week in local DB).
 */
export const pruneLocationsOlderThanOneWeek = async () => {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 7);
  const cutoffPrefix = formatDatePrefix(cutoff);

  const db = await getDb();
  const result = await db.runAsync(
    "DELETE FROM locations WHERE date_time < ?",
    [cutoffPrefix]
  );

  console.log(
    `Pruned locations older than ${cutoffPrefix} (removed ${result.changes ?? 0} rows)`
  );
};

/**
 * Exports today's location rows only to a .json file.
 * Returns the file URI and dated file name.
 */
export const exportLocationsAsJson = async (
  fileName?: string
): Promise<{ uri: string; fileName: string }> => {
  const todayPrefix = formatDatePrefix();
  const rows = await getLocationsByDate(todayPrefix);
  const payload: LocationJsonItem[] = rows.map(
    ({ latitude, longitude, date_time }) => ({
      latitude,
      longitude,
      date_time,
    })
  );

  const safeName =
    fileName ?? `locations_${todayPrefix.replace(/\//g, "-")}.json`;
  const jsonFile = new File(Paths.document, safeName);
  const dir = jsonFile.parentDirectory;
  if (!dir.exists) {
    dir.create({ idempotent: true, intermediates: true });
  }

  jsonFile.write(JSON.stringify(payload, null, 2));

  console.log(
    "Location JSON exported (today only):",
    jsonFile.uri,
    `(${payload.length} rows for ${todayPrefix})`
  );
  return { uri: jsonFile.uri, fileName: safeName };
};
