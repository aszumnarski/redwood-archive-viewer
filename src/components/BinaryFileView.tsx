interface Props {
    fileName: string;
    onDownload: () => void;
}

export default function BinaryFileView({
    fileName,
    onDownload
}: Props) {

    return (
        <div>

            <h3>Binary File</h3>

            <p>{fileName}</p>

            <button
                onClick={onDownload}
            >
                Download
            </button>

        </div>
    );
}