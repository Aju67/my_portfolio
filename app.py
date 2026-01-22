from flask import Flask, render_template, send_file

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/resume")
def view_resume():
    return send_file(
        "static/resume/Ajmal_Resume.pdf",
        mimetype="application/pdf",
        as_attachment=False
    )

if __name__ == "__main__":
    app.run(debug=True)
