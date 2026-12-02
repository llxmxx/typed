const nose = document.getElementById("nose");

chrome.storage.local.get("noses", (result) => {
    nose.checked = result.noses;
});

nose.addEventListener("change", () => {
    chrome.storage.local.set({"noses": nose.checked});
});