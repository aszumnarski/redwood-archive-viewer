import type { ArchiveNode } from "../models/ArchiveNode";
import TreeNode from "./TreeNode";

interface Props {
    rootNode: ArchiveNode;
    selectedNode?: ArchiveNode;
    onNodeSelected: (node: ArchiveNode) => void;
}

export default function ArchiveTree({
    rootNode,
    selectedNode,
    onNodeSelected
}: Props) {
    return (
        <TreeNode
            node={rootNode}
            selectedNode={selectedNode}
            onNodeSelected={onNodeSelected}
            initiallyExpanded
        />
    );
}