import type { ArchiveNode } from "../models/ArchiveNode";

interface Props {
    node: ArchiveNode;
    onNodeSelected: (node: ArchiveNode) => void;
}

export default function TreeNode({
    node,
    onNodeSelected
}: Props) {

    return (
        <div style={{ marginLeft: "20px" }}>

            <div
                onClick={() => onNodeSelected(node)}
                style={{ cursor: "pointer" }}
            >
                [{node.metadata?.type}] {node.metadata?.jobId} - {node.name}
            </div>

            {node.children.map(child => (
                <TreeNode
                    key={child.path}
                    node={child}
                    onNodeSelected={onNodeSelected}
                />
            ))}
        </div>
    );
}