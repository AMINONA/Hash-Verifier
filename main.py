<<<<<<< HEAD
import os
import sys
import hashlib
import webview
from tkinter import Tk
from tkinter.filedialog import askopenfilename


class Api:

    def __init__(self):
        self.file_from_arg = None

        if len(sys.argv) > 1:
            self.file_from_arg = sys.argv[1]
            print(self.file_from_arg)

    def choose_file(self):

        if self.file_from_arg:
            file_path = self.file_from_arg
            self.file_from_arg = None
        else:
            root = Tk()
            root.withdraw()

            root.attributes('-topmost', True)
            root.update()

            file_path = askopenfilename()

            root.destroy()

        if not file_path:
            return {"name": None, "sha256": None, "md5": None}

        sha256 = hashlib.sha256()
        md5 = hashlib.md5()

        with open(file_path, "rb") as f:
            while True:
                chunk = f.read(1024 * 1024)
                if not chunk:
                    break
                sha256.update(chunk)
                md5.update(chunk)

        return {
            "name": os.path.basename(file_path),
            "sha256": sha256.hexdigest(),
            "md5": md5.hexdigest()
        }


api = Api()

window = webview.create_window(
    "Hash Verifier",
    "web/index.html",
    width=600,
    height=500,
    js_api=api
)

=======
import os
import sys
import hashlib
import webview
from tkinter import Tk
from tkinter.filedialog import askopenfilename


class Api:

    def __init__(self):
        self.file_from_arg = None

        if len(sys.argv) > 1:
            self.file_from_arg = sys.argv[1]
            print(self.file_from_arg)

    def choose_file(self):

        if self.file_from_arg:
            file_path = self.file_from_arg
            self.file_from_arg = None
        else:
            root = Tk()
            root.withdraw()

            root.attributes('-topmost', True)
            root.update()

            file_path = askopenfilename()

            root.destroy()

        if not file_path:
            return {"name": None, "sha256": None, "md5": None}

        sha256 = hashlib.sha256()
        md5 = hashlib.md5()

        with open(file_path, "rb") as f:
            while True:
                chunk = f.read(1024 * 1024)
                if not chunk:
                    break
                sha256.update(chunk)
                md5.update(chunk)

        return {
            "name": os.path.basename(file_path),
            "sha256": sha256.hexdigest(),
            "md5": md5.hexdigest()
        }


api = Api()

window = webview.create_window(
    "Hash Verifier",
    "web/index.html",
    width=600,
    height=500,
    js_api=api
)

>>>>>>> b0ee94f23cebc623fb99ce9034116fad72315162
webview.start(gui="edgechromium")