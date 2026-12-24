# NetSniff – Network Packet Sniffer

**Developed by: GUJJU CYBERX**

NetSniff is a Python-based Network Packet Sniffer with a Flask web dashboard. It captures live network packets and displays packet information in a real-time monitoring interface.

## Features

- Live network packet capture
- TCP, UDP and ICMP protocol detection
- IPv4 and IPv6 address detection
- Protocol-based packet filtering
- Live packet statistics
- Source and destination IP address display
- Source and destination port display
- Matrix-style web dashboard
- Packet logging

## Technologies Used

- Python
- Flask
- Scapy
- HTML
- CSS
- JavaScript
- Kali Linux

## Project Structure

```text
NetSniff/
├── app.py
├── main.py
├── requirements.txt
├── README.md
├── logs/
│   └── packets.log
├── src/
│   ├── analyzer.py
│   ├── logger.py
│   └── sniffer.py
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── dashboard.js
```

## Installation

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd NetSniff
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
```

### 3. Activate the Virtual Environment

```bash
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

## Run the Project

Start the application:

```bash
sudo venv/bin/python app.py
```

Open the dashboard in your browser:

```text
http://127.0.0.1:5000
```

## How to Use

1. Start the NetSniff application.
2. Open the web dashboard.
3. Click **START MONITORING**.
4. View live network packets.
5. Select a protocol from the filter dropdown.
6. View TCP, UDP, ICMP, IPv4 or IPv6 packets.
7. Click **STOP MONITORING** to stop packet capture.

## Protocol Filters

| Filter | Description |
|---|---|
| ALL | Display all captured packets |
| TCP | Display TCP packets |
| UDP | Display UDP packets |
| ICMP | Display ICMP packets |
| IPv4 | Display IPv4 packets |
| IPv6 | Display IPv6 packets |

## Security and Ethical Use

NetSniff is developed for educational purposes, cybersecurity learning and authorized network monitoring.

Only capture network traffic on systems and networks where you have permission.

## Developer

**GUJJU CYBERX**

Learn • Code • Secure

**Project:** NetSniff – Network Packet Sniffer

