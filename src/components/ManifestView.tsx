import type { Manifest } from "../models/Manifest";

interface Props {
    manifest: Manifest;
}

export default function ManifestView(
    { manifest }: Props
) {

    return (
        <div>
            <h2>Manifest</h2>

            <p>
                Root Job: {manifest.rootJobId}
            </p>

            <p>
                Definition:
                {" "}
                {manifest.rootJobDefinition}
            </p>

            <p>
                Jobs:
                {" "}
                {manifest.jobCount}
            </p>

            <p>
                Files:
                {" "}
                {manifest.fileCount}
            </p>
        </div>
    );
}