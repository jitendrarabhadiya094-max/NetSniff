from flask import Flask, render_template, jsonify
from src.sniffer import (
    start_sniffing,
    stop_sniffing,
    get_dashboard_data
)

app = Flask(__name__)


@app.route("/")
def dashboard():
    return render_template("index.html")


@app.route("/api/start", methods=["POST"])
def start_capture():
    started = start_sniffing()

    if started:
        return jsonify({
            "status": "success",
            "message": "Packet monitoring started"
        })

    return jsonify({
        "status": "running",
        "message": "Packet monitoring is already running"
    })


@app.route("/api/stop", methods=["POST"])
def stop_capture():
    stop_sniffing()

    return jsonify({
        "status": "success",
        "message": "Packet monitoring stopped"
    })


@app.route("/api/data")
def packet_data():
    return jsonify(get_dashboard_data())


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False,
        threaded=True
    )
