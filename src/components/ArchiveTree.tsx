import type { ArchiveNode } from "../models/ArchiveNode";
import TreeNode from "./TreeNode";

interface Props {
    rootNode: ArchiveNode;
    onNodeSelected: (node: ArchiveNode) => void;
}

export default function ArchiveTree({
    rootNode,
    onNodeSelected
}: Props) {

    return (
        <TreeNode
            node={rootNode}
            onNodeSelected={onNodeSelected}
        />
    );
}