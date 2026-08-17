import type { ArchiveNode } from "../models/ArchiveNode";
import type { JobFileMetadata } from "../models/JobFileMetadata";
import FileList from "./FileList";

interface Props {
    node: ArchiveNode;
    onFileSelected: (file: JobFileMetadata) => void;
}

export default function JobDetails({
    node,
    onFileSelected
}: Props) {

    const metadata = node.metadata;

    if (!metadata) {
        return <div>No metadata available.</div>;
    }

    return (
        <div>

            <h2>{metadata.jobDefinition}</h2>

            <p>
                <strong>Job Id:</strong> {metadata.jobId}
            </p>

            <p>
                <strong>Status:</strong> {metadata.status}
            </p>

            <p>
                <strong>Owner:</strong> {metadata.owner}
            </p>

            <p>
                <strong>Type:</strong> {metadata.type}
            </p>

            <h3>Parameters</h3>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>In Value</th>
                        <th>Out Value</th>
                    </tr>
                </thead>

                <tbody>
                    {metadata.parameters?.map(parameter => (
                        <tr key={parameter.name}>
                            <td>{parameter.name}</td>
                            <td>{parameter.inValue}</td>
                            <td>{parameter.outValue}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h3>Files</h3>

            <FileList
                files={metadata.files}
                onFileSelected={onFileSelected}
            />

        </div>
    );
}