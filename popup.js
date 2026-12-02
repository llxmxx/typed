const nose = document.getElementById("nose");
const caps = document.getElementById("caps");

chrome.storage.local.get(["noses", "cap"], (result) => {
    nose.checked = result.noses;
    caps.checked = result.cap;
});
nose.addEventListener("change", () => {
    chrome.storage.local.set({"noses": nose.checked});
});

caps.addEventListener("change", () => {
    chrome.storage.local.set({"cap": caps.checked});
});