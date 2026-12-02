console.log("typed is running")

let noses = false;
let cap = false;

const table = {
    "😃": ":D",
    "🙂": ":)",
    "🙁": ":(",
    "😮": ":o",
    "❤": "<3",
    "😕": ":/",
    "😘": ":*",
    "😛" : ":p",
    "😊" : "=)",
    "😉" : ";)",
    ":3": ":3"
}

chrome.storage.local.get(["noses", "cap"], (result) => {
    noses = result.noses;
    cap = result.cap;
    const observer = new MutationObserver(check);
    observer.observe(document.body, {childList: true, subtree: true});
});

function check(){
    const emojis = document.querySelectorAll('img[src*="emoji.php"]');
    const quotes = document.querySelectorAll("blockquote");

    for(const e of emojis){
        let r = table[e.alt];
        if(r){
            if(noses && ![":3", "<3", "=)"].includes(r)) r = r[0] + '-' + r.slice(1);
            if(cap) r = r.toUpperCase();
            e.parentElement.replaceWith(r);
        }
    }

    for(const q of quotes){
        const text = q.textContent;
        if(text.startsWith(":") || text.startsWith(".")){
            q.replaceWith(">" + text);
        }
    }
}


