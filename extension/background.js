chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "sendText",
    title: "Send selected text",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  console.log('clicked')
  if (info.menuItemId === "sendText") {
    const selectedText = info.selectionText;

    fetch("http://localhost:5000/api/receive", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: selectedText })
    })
    .then(response => response.json())
    .then(data => console.log("Server response:", data))
    .catch(err => console.error(err));
  }
});

chrome.contextMenus.create({
  id: "trollText",
  title: "Troll me 😂",
  contexts: ["selection"]
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === "trollText") {
    const selectedText = info.selectionText;

    fetch("http://localhost:5000/api/receiveToJudge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: selectedText })
    })
    .then(res => res.json())
    .then(data => console.log("Troll result:", data.judgment))
    .catch(err => console.error(err));
  }
});


// background.js
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "sendText",
    title: "Send selected text",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  console.log('overlay')
  if (info.menuItemId === "sendText") {
    const text = info.selectionText;

    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (selectedText) => {
        // remove existing overlay if any
        const old = document.getElementById("minvervaOverlay");
        if (old) old.remove();

        // create new overlay
        const overlay = document.createElement("div");
        overlay.id = "minvervaOverlay";
        overlay.style = `
          position: fixed;
          top: 20px;
          right: 20px;
          width: 300px;
          padding: 10px;
          background: white;
          border: 1px solid black;
          box-shadow: 0 0 10px rgba(0,0,0,0.3);
          z-index: 9999;
        `;
        overlay.innerText = selectedText;

        // close button
        const closeBtn = document.createElement("button");
        closeBtn.innerText = "✕";
        closeBtn.style = "margin-left: 10px;";
        closeBtn.onclick = () => overlay.remove();
        overlay.appendChild(closeBtn);

        document.body.appendChild(overlay);
      },
      args: [text]
    });
  }
});
