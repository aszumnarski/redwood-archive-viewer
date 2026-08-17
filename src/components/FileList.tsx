import type { JobFileMetadata } from "../models/JobFileMetadata";

interface Props {
  files: JobFileMetadata[];
  onFileSelected: (file: JobFileMetadata) => void;
}

export default function FileList({ files, onFileSelected }: Props) {
  return (
    <ul>
      {files.map((file) => (
        <li
          key={file.zipPath}
          onClick={() => onFileSelected(file)}
          style={{ cursor: "pointer" }}
        >
          {file.name}
        </li>
      ))}
    </ul>
  );
}
