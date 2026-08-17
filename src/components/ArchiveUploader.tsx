import { ArchiveParser } from "../services/ArchiveParser";

export default function ArchiveUploader() {

    const parser = new ArchiveParser();

    const handleUpload = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {

        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        const archive = await parser.parse(file);

        console.log("MANIFEST");
        console.log(archive.manifest);

        console.log("TREE");
        console.log(archive.tree);
    };

    return (
        <input
            type="file"
            accept=".zip"
            onChange={handleUpload}
        />
    );
}