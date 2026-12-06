I had a spare laptop and wanted to continue work away from my desk. It gave me a networking question to study: how could I reach the machine while keeping the terminal off the public internet?

## A VPN changes the access boundary

I compared using a VPS, forwarding an SSH port and reusing the equipment I already had. In the design I documented, WireGuard terminates on the router. Once connected to the VPN, the authorized device can reach the laptop running SSH.

The layers make troubleshooting easier. The VPN provides the network path. SSH authenticates the session. tmux keeps the work open when the phone loses its connection. Its scope ends when the host shuts down or restarts.

## What came out of the lab

The repository has the topology, configuration examples and scripts for preparing the machine and starting sessions. The work was documented as a lab, with full deployment validation still outstanding. The access requirement was to reach the specific host while keeping the rest of the LAN outside that scope.

I took one lesson into later projects: identify the service you need to reach before deciding how much of the network to make accessible.
