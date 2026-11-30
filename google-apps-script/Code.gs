const STATE_SHEET_NAME = "LifeOS State";
const STATE_COLLECTIONS = ["lessons", "problems", "questions", "projectTasks", "notes", "activity", "calendarBreaks"];
const SCRIPT_PROPERTY_KEYS = {
  spreadsheetId: "LIFEOS_SPREADSHEET_ID",
  token: "LIFEOS_SYNC_TOKEN",
  email: "LIFEOS_REMINDER_EMAIL",
  reminderTime: "LIFEOS_REMINDER_TIME",
  reminderEnabled: "LIFEOS_REMINDER_ENABLED",
  lastReminderDate: "LIFEOS_LAST_REMINDER_DATE"
};

function setupLifeOS() {
  const properties = PropertiesService.getScriptProperties();
  let spreadsheetId = properties.getProperty(SCRIPT_PROPERTY_KEYS.spreadsheetId);
  let spreadsheet;
  if (spreadsheetId) {
    spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  } else {
    spreadsheet = SpreadsheetApp.create("LifeOS Learning Tracker");
    properties.setProperty(SCRIPT_PROPERTY_KEYS.spreadsheetId, spreadsheet.getId());
    properties.setProperty(SCRIPT_PROPERTY_KEYS.token, Utilities.getUuid() + Utilities.getUuid());
    spreadsheetId = spreadsheet.getId();
  }
  let sheet = spreadsheet.getSheetByName(STATE_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(STATE_SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.getRange(1, 1, 1, 3).setValues([["Collection", "ID", "JSON"]]);
  GmailApp.getRemainingDailyQuota();
  console.log("Spreadsheet: " + spreadsheet.getUrl());
  console.log("Sync token: " + properties.getProperty(SCRIPT_PROPERTY_KEYS.token));
  console.log("Copy the token into Reminder settings in the LifeOS website. Do not publish it.");
}

function doGet(e) {
  const callback = e && e.parameter && e.parameter.callback;
  try {
    const parameters = e && e.parameter ? e.parameter : {};
    authorize_(parameters.token);
    let result;
    if (parameters.action === "state") {
      result = readState_();
    } else if (parameters.action === "reminder") {
      result = readReminderSettings_();
    } else {
      throw new Error("Unsupported read action.");
    }
    return output_(result, callback);
  } catch (error) {
    return output_({ ok: false, error: error.message || String(error) }, callback);
  }
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    authorize_(payload.token);
    let result;
    if (payload.action === "writeState") {
      result = writeState_(payload.state);
    } else if (payload.action === "setReminder") {
      result = writeReminderSettings_(payload);
    } else {
      throw new Error("Unsupported write action.");
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true, ...result }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: error.message || String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function output_(result, callback) {
  if (callback) {
    if (!/^[A-Za-z_$][0-9A-Za-z_$]*(\.[A-Za-z_$][0-9A-Za-z_$]*)*$/.test(callback)) {
      throw new Error("Invalid JSONP callback.");
    }
    return ContentService.createTextOutput(callback + "(" + JSON.stringify(result) + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

function authorize_(providedToken) {
  const expectedToken = PropertiesService.getScriptProperties().getProperty(SCRIPT_PROPERTY_KEYS.token);
  if (!expectedToken || !providedToken || providedToken !== expectedToken) {
    throw new Error("Access denied. Check the Apps Script sync token.");
  }
}

function stateSheet_() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty(SCRIPT_PROPERTY_KEYS.spreadsheetId);
  if (!spreadsheetId) throw new Error("Run setupLifeOS() before using cloud sync.");
  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  const sheet = spreadsheet.getSheetByName(STATE_SHEET_NAME);
  if (!sheet) throw new Error("The LifeOS State sheet is missing. Run setupLifeOS() again.");
  return sheet;
}

function readState_() {
  const sheet = stateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { ok: true, state: null, updatedAt: null };
  const rows = sheet.getRange(2, 1, lastRow - 1, 3).getValues();
  let metadata = null;
  let updatedAt = null;
  const state = {};
  STATE_COLLECTIONS.forEach(function (name) { state[name] = []; });
  rows.forEach(function (row) {
    if (!row[0] || !row[2]) return;
    const value = JSON.parse(row[2]);
    if (row[0] === "meta" && row[1] === "state") metadata = value;
    else if (row[0] === "meta" && row[1] === "updatedAt") updatedAt = value;
    else if (STATE_COLLECTIONS.indexOf(row[0]) !== -1) state[row[0]].push(value);
  });
  if (!metadata) return { ok: true, state: null, updatedAt: null };
  return { ok: true, state: Object.assign(metadata, state), updatedAt: updatedAt };
}

function writeState_(state) {
  if (!state || !Array.isArray(state.lessons)) throw new Error("The submitted learning state is invalid.");
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const updatedAt = new Date().toISOString();
    const rows = [
      ["meta", "state", JSON.stringify({
        version: state.version || 1,
        settings: state.settings || {},
        createdAt: state.createdAt || updatedAt
      })],
      ["meta", "updatedAt", JSON.stringify(updatedAt)]
    ];
    STATE_COLLECTIONS.forEach(function (name) {
      const collection = Array.isArray(state[name]) ? state[name] : [];
      collection.forEach(function (item, index) {
        rows.push([name, item && item.id ? String(item.id) : String(index), JSON.stringify(item)]);
      });
    });
    const sheet = stateSheet_();
    sheet.clearContents();
    sheet.getRange(1, 1, 1, 3).setValues([["Collection", "ID", "JSON"]]);
    if (rows.length) {
      const dataRange = sheet.getRange(2, 1, rows.length, 3);
      dataRange.setNumberFormat("@");
      dataRange.setValues(rows);
    }
    return { updatedAt: updatedAt };
  } finally {
    lock.releaseLock();
  }
}

function readReminderSettings_() {
  const properties = PropertiesService.getScriptProperties();
  return {
    ok: true,
    enabled: properties.getProperty(SCRIPT_PROPERTY_KEYS.reminderEnabled) === "true",
    email: properties.getProperty(SCRIPT_PROPERTY_KEYS.email) || "",
    time: properties.getProperty(SCRIPT_PROPERTY_KEYS.reminderTime) || "21:00"
  };
}

function writeReminderSettings_(payload) {
  const enabled = payload.enabled === true;
  const email = String(payload.email || "").trim();
  const time = String(payload.time || "21:00");
  if (enabled && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Enter a valid reminder email address.");
  }
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) throw new Error("The reminder time is invalid.");
  const properties = PropertiesService.getScriptProperties();
  properties.setProperty(SCRIPT_PROPERTY_KEYS.reminderEnabled, String(enabled));
  properties.setProperty(SCRIPT_PROPERTY_KEYS.email, email);
  properties.setProperty(SCRIPT_PROPERTY_KEYS.reminderTime, time);
  updateReminderTrigger_(enabled);
  return { enabled: enabled, email: email, time: time };
}

function updateReminderTrigger_(enabled) {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    if (trigger.getHandlerFunction() === "sendLearningReminder") ScriptApp.deleteTrigger(trigger);
  });
  if (enabled) ScriptApp.newTrigger("sendLearningReminder").timeBased().everyMinutes(15).create();
}

function sendLearningReminder() {
  const properties = PropertiesService.getScriptProperties();
  if (properties.getProperty(SCRIPT_PROPERTY_KEYS.reminderEnabled) !== "true") return;
  const email = properties.getProperty(SCRIPT_PROPERTY_KEYS.email);
  const targetTime = properties.getProperty(SCRIPT_PROPERTY_KEYS.reminderTime) || "21:00";
  if (!email) throw new Error("The reminder recipient is not configured.");
  const now = new Date();
  const timezone = Session.getScriptTimeZone();
  const currentDate = Utilities.formatDate(now, timezone, "yyyy-MM-dd");
  const currentTime = Utilities.formatDate(now, timezone, "HH:mm");
  if (properties.getProperty(SCRIPT_PROPERTY_KEYS.lastReminderDate) === currentDate) return;
  const currentMinutes = Number(currentTime.slice(0, 2)) * 60 + Number(currentTime.slice(3, 5));
  const targetMinutes = Number(targetTime.slice(0, 2)) * 60 + Number(targetTime.slice(3, 5));
  const minutesAfterTarget = (currentMinutes - targetMinutes + 1440) % 1440;
  if (minutesAfterTarget >= 15) return;
  GmailApp.sendEmail(
    email,
    "Time for your LifeOS learning session",
    "One focused hour today moves your skills forward. Open your LifeOS Learning Tracker and continue at your own pace."
  );
  properties.setProperty(SCRIPT_PROPERTY_KEYS.lastReminderDate, currentDate);
}
