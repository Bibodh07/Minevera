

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
