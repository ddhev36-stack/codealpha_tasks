
/****************************************************
 * SHOPSPHERE - GOOGLE SHEETS BACKEND
 * Customer Form: Name, Email, Phone
 ****************************************************/

const CONFIG = {
  SHEET_NAME: "Responses",
  PROPERTY_NAME: "SPREADSHEET_ID"
};


/***********************
 * 1. GET REQUEST
 ***********************/
function doGet(e) {
  try {
    const params = e && e.parameter ? e.parameter : {};

    const result = saveCustomer(
      params.name,
      params.email,
      params.phone
    );

    return sendJson(result);

  } catch (error) {
    console.error(error);

    return sendJson({
      success: false,
      message: "Server error while saving response."
    });
  }
}


/***********************
 * 2. POST REQUEST
 ***********************/
function doPost(e) {
  try {
    let data = {};

    if (e && e.postData && e.postData.contents) {
      const contentType = e.postData.type || "";

      if (contentType.indexOf("application/json") !== -1) {
        data = JSON.parse(e.postData.contents);
      } else {
        data = e.parameter || {};
      }
    } else {
      data = e && e.parameter ? e.parameter : {};
    }

    const result = saveCustomer(
      data.name,
      data.email,
      data.phone
    );

    return sendJson(result);

  } catch (error) {
    console.error(error);

    return sendJson({
      success: false,
      message: "Unable to process submission."
    });
  }
}


/***********************
 * 3. SAVE CUSTOMER
 ***********************/
function saveCustomer(name, email, phone) {

  name = cleanInput(name);
  email = cleanInput(email).toLowerCase();
  phone = cleanInput(phone);

  // Validate required fields
  if (!name || !email || !phone) {
    return {
      success: false,
      message: "Name, email and phone are required."
    };
  }

  if (name.length > 100) {
    return {
      success: false,
      message: "Name is too long."
    };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return {
      success: false,
      message: "Please enter a valid email."
    };
  }

  const phoneDigits = phone.replace(/\D/g, "");

  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    return {
      success: false,
      message: "Please enter a valid phone number."
    };
  }

  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(15000);

    const sheet = getResponseSheet();

    // Append a new customer response
    sheet.appendRow([
      new Date(),
      safeCell(name),
      safeCell(email),
      safeCell(phone)
    ]);

    return {
      success: true,
      message: "Customer response saved successfully."
    };

  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Could not save data to Google Sheets."
    };

  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}


/***********************
 * 4. GET OR CREATE SHEET
 ***********************/
function getResponseSheet() {

  const spreadsheetId = PropertiesService
    .getScriptProperties()
    .getProperty(CONFIG.PROPERTY_NAME);

  if (!spreadsheetId) {
    throw new Error("Spreadsheet ID is not configured.");
  }

  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);

  let sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(CONFIG.SHEET_NAME);
  }

  // Add headers only when the sheet is empty
  if (sheet.getLastRow() === 0) {

    sheet.getRange(1, 1, 1, 4).setValues([[
      "Timestamp",
      "Name",
      "Email",
      "Phone"
    ]]);

    sheet.getRange(1, 1, 1, 4)
      .setFontWeight("bold")
      .setBackground("#172554")
      .setFontColor("#ffffff");

    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, 4);
  }

  return sheet;
}


/***********************
 * 5. SETUP SHEET
 ***********************/
function setupSheet() {

  const sheet = getResponseSheet();

  Logger.log("ShopSphere Responses sheet is ready.");
  Logger.log(sheet.getParent().getUrl());

  return "Setup completed successfully.";
}


/***********************
 * 6. INPUT CLEANING
 ***********************/
function cleanInput(value) {

  if (value === null || value === undefined) {
    return "";
  }

  return String(value).trim();
}


/***********************
 * 7. PREVENT FORMULA INPUT
 ***********************/
function safeCell(value) {

  const text = String(value);

  if (/^[=+\-@]/.test(text)) {
    return "'" + text;
  }

  return text;
}


/***********************
 * 8. JSON RESPONSE
 ***********************/
function sendJson(data) {

  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}


/***********************
 * 9. MANUAL TEST
 ***********************/
function testSaveCustomer() {

  const result = saveCustomer(
    "Test Customer",
    "test@example.com",
    "9876543210"
  );

  Logger.log(result);
}
