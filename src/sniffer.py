import threading
from scapy.all import sniff
from src.analyzer import get_protocol, get_ip_addresses, get_ports, get_ip_version
from src.logger import log_packet

# Shared packet data
packets_data = []
stats = {
    "total": 0,
    "TCP": 0,
    "UDP": 0,
    "ICMP": 0
}

sniffer_thread = None
sniffing = False
data_lock = threading.Lock()


def packet_callback(packet):
    global stats

    protocol = get_protocol(packet)
    source_ip, destination_ip = get_ip_addresses(packet)
    ip_version = get_ip_version(packet)
    source_port, destination_port = get_ports(packet)

    details = {
        "protocol": protocol,
        "ip_version": ip_version,
        "source_ip": source_ip,
        "destination_ip": destination_ip,
        "source_port": str(source_port),
        "destination_port": str(destination_port)
    }

    log_packet(str(details))

    with data_lock:
        stats["total"] += 1

        if protocol in stats:
            stats[protocol] += 1

        packets_data.insert(0, details)
        del packets_data[100:]


def capture_packets():
    global sniffing

    try:
        sniff(
            prn=packet_callback,
            store=False,
            stop_filter=lambda packet: not sniffing
        )
    finally:
        sniffing = False


def start_sniffing():
    global sniffer_thread, sniffing

    if sniffing:
        return False

    sniffing = True

    sniffer_thread = threading.Thread(
        target=capture_packets,
        daemon=True
    )

    sniffer_thread.start()
    return True


def stop_sniffing():
    global sniffing
    sniffing = False


def get_dashboard_data():
    with data_lock:
        return {
            "stats": stats.copy(),
            "packets": list(packets_data)
        }
