interface Props {
    tree: string;
}

export default function TreeView(
    { tree }: Props
) {

    return (
        <div>
            <h2>Tree</h2>

            <pre>
                {tree}
            </pre>
        </div>
    );
}