import type { ArchiveNode } from "../models/ArchiveNode";
import TreeNode from "./TreeNode";

interface Props {
    rootNode: ArchiveNode;
    selectedNode?: ArchiveNode;
    onNodeSelected: (node: ArchiveNode) => void;
    expandAll?: boolean;
    searchText?: string;
}

export default function ArchiveTree({
    rootNode,
    selectedNode,
    onNodeSelected,
    expandAll,
    searchText
}: Props) {
    return (
        <TreeNode
            node={rootNode}
            selectedNode={selectedNode}
            onNodeSelected={onNodeSelected}
            expandAll={expandAll}
            searchText={searchText}
        />
    );
}