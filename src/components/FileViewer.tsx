interface Props {
    fileName: string;
    content: string;
    onDownload: () => void;
}

export default function FileViewer({
    fileName,
    content,
    onDownload
}: Props) {

    return (
        <div>

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                }}
            >
                <h3>{fileName}</h3>

                <button
                    onClick={onDownload}
                >
                    Download
                </button>
            </div>

            <div
                style={{
                    border: "1px solid #ddd",
                    padding: "10px",
                    maxHeight: "600px",
                    overflow: "auto",
                    backgroundColor: "#f5f5f5"
                }}
            >
                <pre
                    style={{
                        whiteSpace: "pre-wrap",
                        margin: 0
                    }}
                >
                    {content}
                </pre>
            </div>

        </div>
    );
}