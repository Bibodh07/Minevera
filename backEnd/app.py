from flask import Flask, request, jsonify,render_template
from flask_cors import CORS
from dotenv import load_dotenv
from parser import judgeText
from flask import Flask, request, jsonify
import requests
import subprocess
import os
import threading



load_dotenv()

app = Flask(__name__)
CORS(app)  # allow all origins for development



def send_to_overlay(text, image_base64=None):
    data = {"text": text, "image": image_base64}
    try:
        requests.post("http://localhost:5001/update_overlay", json=data)
    except Exception as e:
        print("Overlay not running:", e)




@app.route("/api/receive", methods=["POST"])
def receive_text():
    data = request.get_json()
    text = data.get("text", "")
    processed = judgeText(text)

    # Launch overlay in a separate thread so Flask keeps running
    send_to_overlay(processed)
    return jsonify({"processedText": processed})



@app.route("/api/receiveToJudge", methods=["POST"])
def beJudged():
    data = request.get_json()
    inp = data.get("text", "")
    judgment = judgeText(inp)
    return jsonify({"judgment": judgment})


@app.route("/api/receiveFromOverlay", methods=["POST"])
def receive_from_overlay():
    data = request.get_json()
    print("Received from overlay:", data)  # <- logs input in console

    text = data.get("text", "")
    judgment = judgeText(text)

    # Optionally, push it to overlay so user sees their own input + AI response
    threading.Thread(target=send_to_overlay, args=(judgment,)).start()

    return jsonify({"judgment": judgment})

def run_flask():
    app.run(debug=True, use_reloader=False)  # important: use_reloader=False


if __name__ == "__main__":
    # Resolve absolute path to electronOverlay folder
    electron_dir = os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..", "electronOverlay")
    )

    print("Launching Electron from:", electron_dir)

    # Start Electron
    subprocess.Popen(["npm", "start"], cwd=electron_dir, shell=True)

    # Start Flask
    run_flask()

    
   