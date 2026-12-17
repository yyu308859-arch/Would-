// db.js — Firebase Realtime Database & LocalStorage Sync
var DB_URL = "https://our-little-world-73316-default-rtdb.firebaseio.com";

function dbSave(path, data) {
  try {
    localStorage.setItem("cache_" + path, JSON.stringify(data));
  } catch (e) {}

  return fetch(DB_URL + "/" + path + ".json", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).catch(function(err) {
    console.warn("dbSave offline/error:", err);
  });
}

function dbGet(path) {
  return fetch(DB_URL + "/" + path + ".json")
    .then(function(res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function(data) {
      if (data !== null && data !== undefined) {
        try {
          localStorage.setItem("cache_" + path, JSON.stringify(data));
        } catch (e) {}
      }
      return data;
    })
    .catch(function() {
      try {
        var cached = localStorage.getItem("cache_" + path);
        return cached ? JSON.parse(cached) : null;
      } catch (e) {
        return null;
      }
    });
}