let logs_1 = [
  "INFO: Server started on port 3000",
  "DEBUG: user=admin token=abc123 connected",
  "WARN: High memory usage detected at 87%"
];

let logs_2 = [
  "FATAL: System overload detected, shutting down",
  "DEBUG: token=def456$ refreshed for session",
  "ERROR: Null pointer exception in module auth"
];

let logs_3 = [
  "ERROR: Failed to connect to db, retry=3",
  "DEBUG: api_key=XYZ789 used in request",
  "/INFO: Cache cleared successfully",
  "WARN: Disk usage at 92%, threshold=90%",
  "/INFO: Disk usage stabilized"
];


function sanitizeLog(entry, disallowedCharacters) {
  let replace = entry;
  for(let i = 0; i < entry.length; i++) {
    if(disallowedCharacters.includes(entry[i])) {
      replace = replace.replace(entry[i], "#");
    }
  }
  return replace;
}

function cleanLogs(logs, disallowedCharacters) {
  let count = 0;
  let sanitizeCount = 0;
    for(const string of logs) {
      if(string.includes("$")) {
        return "Sanitizing stopped. Failure Reason: Fatal character occurred.";
      }
      else if (string.startsWith("/")) {
        count++;
      }
      else {
        sanitizeCount++;
        sanitizeLog(string, disallowedCharacters);
      }
    }
    return `Total Entry Count: ${logs.length}. Sanitized Entry Count: ${sanitizeCount}. Informational Entry Count: ${count}. Finished sanitizing logs.`;
}

console.log(sanitizeLog("DEBUG: Server started on port 3000",["a", "S", "r", "t"]));
console.log(cleanLogs(logs_1, ["a", "A", "c", "T"]));
