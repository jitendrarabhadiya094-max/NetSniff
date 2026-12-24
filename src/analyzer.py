from scapy.all import IP, IPv6, TCP, UDP, ICMP


def get_protocol(packet):
    if TCP in packet:
        return "TCP"

    elif UDP in packet:
        return "UDP"

    elif ICMP in packet:
        return "ICMP"

    elif IP in packet:
        return "IPv4"

    elif IPv6 in packet:
        return "IPv6"

    else:
        return "Other"


def get_ip_addresses(packet):
    if IP in packet:
        source_ip = packet[IP].src
        destination_ip = packet[IP].dst

    elif IPv6 in packet:
        source_ip = packet[IPv6].src
        destination_ip = packet[IPv6].dst

    else:
        source_ip = "Unknown"
        destination_ip = "Unknown"

    return source_ip, destination_ip
def get_ports(packet):
    if TCP in packet:
        source_port = packet[TCP].sport
        destination_port = packet[TCP].dport

    elif UDP in packet:
        source_port = packet[UDP].sport
        destination_port = packet[UDP].dport

    else:
        source_port = "N/A"
        destination_port = "N/A"

    return source_port, destination_port
def get_ip_version(packet):
    if IP in packet:
        return "IPv4"

    elif IPv6 in packet:
        return "IPv6"

    else:
        return "Unknown"
