interface Props {
    content: string;
}

export default function FileViewer({
    content
}: Props) {

    return (
        <pre
            style={{
                whiteSpace: "pre-wrap",
                overflow: "auto"
            }}
        >
            {content}
        </pre>
    );
}