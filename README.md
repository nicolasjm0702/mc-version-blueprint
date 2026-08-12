# Server Version

Shows the Minecraft server version (e.g. `1.20.1`) below Network (Outbound) on the server console.

Pings the server's own game port (Minecraft Server List Ping — the same handshake a
vanilla client uses to show server info in its multiplayer list) for the version while
the process is running. If the server is stopped, falls back to the egg's own version
variable (`VANILLA_VERSION`, `MC_VERSION`, `MINECRAFT_VERSION`, `BUNGEE_VERSION`,
`SPONGE_VERSION`, or `WATERDOG_VERSION` — whichever the egg exposes). No RCON, no query
protocol, no writes. Servers whose egg doesn't expose a `SERVER_JARFILE` variable (i.e.
not a standard Minecraft egg) never render the block, so other games' panels are
untouched.

## Installation

1. Drop `mcserverversion.blueprint` into your Pterodactyl root folder (usually `/var/www/pterodactyl/`).
2. Run:

   ```bash
   blueprint -i mcserverversion
   ```

## Removal

```bash
blueprint -r mcserverversion
```
