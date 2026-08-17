import type { JobFileMetadata } from "../models/JobFileMetadata";

interface Props {
    files: JobFileMetadata[];
    onFileSelected:
        (zipPath: string) => void;
}

export default function FileList({
    files,
    onFileSelected
}: Props) {

    return (
        <ul>
            {files.map(file => (
                <li
                    key={file.zipPath}
                    style={{
                        cursor: "pointer"
                    }}
                    onClick={() => onFileSelected(file.zipPath)}
                >
                    {file.name}
                </li>
            ))}
        </ul>
    );
}