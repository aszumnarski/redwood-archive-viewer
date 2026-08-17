import { ArchiveParser } from "../services/ArchiveParser";
import type { Archive } from "../models/Archive";

interface Props {
    onArchiveLoaded: (archive: Archive) => void;
}

export default function ArchiveUploader(
    { onArchiveLoaded }: Props
) {

    const parser = new ArchiveParser();

    const handleUpload = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {

        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        const archive =
            await parser.parse(file);

        onArchiveLoaded(archive);
    };

    return (
        <input
            type="file"
            accept=".zip"
            onChange={handleUpload}
        />
    );
}