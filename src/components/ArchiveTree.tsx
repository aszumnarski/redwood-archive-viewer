import type { ArchiveNode } from "../models/ArchiveNode";
import TreeNode from "./TreeNode";

interface Props {
  rootNode: ArchiveNode;
  selectedNode?: ArchiveNode;
  onNodeSelected: (node: ArchiveNode) => void;
  expandAll: boolean;
  treeVersion: number;
  searchText?: string;
}

export default function ArchiveTree({
  rootNode,
  selectedNode,
  onNodeSelected,
  expandAll,
  treeVersion,
  searchText,
}: Props) {
  return (
    <TreeNode
      node={rootNode}
      selectedNode={selectedNode}
      onNodeSelected={onNodeSelected}
      expandAll={expandAll}
      treeVersion={treeVersion}
      searchText={searchText}
    />
  );
}