

def judgeText (inp):

    if (len(inp) > 10 and len(inp) <= 30):
        print('Not bad')
        return "not bad"
    elif (len(inp) > 30 and len(inp) <= 50):
        print('nice')
        return "Nice"
    else:
        print('wtf')
        return "Wtf chill out"
    

import subprocess
import os

if __name__ == "__main__":
    # Resolve absolute path to electronOverlay folder
    electron_dir = os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..", "electronOverlay")
    )

    print("Launching Electron from:", electron_dir)

    # Start Electron
    subprocess.Popen(["npm", "start"], cwd=electron_dir, shell=True)

    
    