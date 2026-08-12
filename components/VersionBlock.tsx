import { faCodeBranch } from "@fortawesome/free-solid-svg-icons";
import http from "@/api/http";
import { ServerContext } from "@/state/server";
import React, { useEffect, useState } from "react";
import StatBlock from "@/components/server/console/StatBlock";

interface VersionResponse {
    online: boolean;
    version?: string;
}

type Status = VersionResponse | "error" | null;

const POLL_INTERVAL_MS = 20 * 1000; // 20 seconds

const VERSION_ENV_VARS = [
    "VANILLA_VERSION",
    "MC_VERSION",
    "MINECRAFT_VERSION",
    "BUNGEE_VERSION",
    "SPONGE_VERSION",
    "WATERDOG_VERSION",
];

export default () => {
    const uuid = ServerContext.useStoreState((state) => state.server.data?.id);
    const variables = ServerContext.useStoreState(
        (state) => state.server.data?.variables,
    );
    const [status, setStatus] = useState<Status>(null);

    const isMinecraft =
        variables?.some((v) => v.envVariable === "SERVER_JARFILE") ?? false;

    const eggVersion = variables?.find((v) =>
        VERSION_ENV_VARS.includes(v.envVariable),
    )?.serverValue;

    useEffect(() => {
        if (!isMinecraft || !uuid) {
            return;
        }

        let cancelled = false;
        const fetchStatus = () => {
            http.get(
                `/api/client/extensions/mcserverversion/servers/${uuid}/version`,
            )
                .then(({ data }) => !cancelled && setStatus(data))
                .catch((error) => {
                    console.error("[serverversion] request failed", error);
                    if (!cancelled) setStatus("error");
                });
        };

        fetchStatus();
        const interval = window.setInterval(fetchStatus, POLL_INTERVAL_MS);

        return () => {
            cancelled = true;
            window.clearInterval(interval);
        };
    }, [isMinecraft, uuid]);

    if (!isMinecraft) {
        return null;
    }

    return (
        <StatBlock icon={faCodeBranch} title={"Version"}>
            {(() => {
                if (status === "error") {
                    return <span className="text-red-400">Error</span>;
                }

                if (status?.version) {
                    return <span className="text-gray-50">{status.version}</span>;
                }

                if (eggVersion) {
                    return <span className="text-gray-400">{eggVersion}</span>;
                }

                return <span className="text-gray-400">Offline</span>;
            })()}
        </StatBlock>
    );
};
