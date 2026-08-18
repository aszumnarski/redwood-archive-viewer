import { useEffect, useState } from "react";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import SettingsIcon from "@mui/icons-material/Settings";
import LinkIcon from "@mui/icons-material/Link";
import DescriptionIcon from "@mui/icons-material/Description";

import type { ArchiveNode } from "../models/ArchiveNode";

interface Props {
  node: ArchiveNode;
  selectedNode?: ArchiveNode;
  onNodeSelected: (node: ArchiveNode) => void;
  initiallyExpanded?: boolean;
  expandAll?: boolean;
  searchText?: string;
}

export default function TreeNode({
  node,
  selectedNode,
  onNodeSelected,
  initiallyExpanded = false,
  expandAll,
  searchText,
}: Props) {
  const [expanded, setExpanded] = useState(initiallyExpanded);

  useEffect(() => {
    if (expandAll !== undefined) {
      setExpanded(expandAll);
    }
  }, [expandAll]);

  const searchActive = !!searchText && searchText.trim().length >= 3;

  const hasChildren = node.children.length > 0;

  const isSelected = selectedNode?.id === node.id;

  const toggleExpanded = (event: React.MouseEvent) => {
    event.stopPropagation();

    if (hasChildren) {
      setExpanded(!expanded);
    }
  };

  const selectNode = () => {
    onNodeSelected(node);
  };

  const hasMatch = (node: ArchiveNode, searchText: string): boolean => {
    const search = searchText.toLowerCase();

    const currentMatch =
      node.name.toLowerCase().includes(search) ||
      String(node.metadata?.jobId ?? "").includes(search);

    if (currentMatch) {
      return true;
    }

    return node.children.some((child) => hasMatch(child, searchText));
  };

  const matchesSearch = searchActive && hasMatch(node, searchText);

  useEffect(() => {
    if (searchActive && matchesSearch) {
      setExpanded(true);
    }
  }, [searchActive, matchesSearch]);

  useEffect(() => {
    if (!searchText || searchText.trim().length < 3) {
      setExpanded(initiallyExpanded);
    }
  }, [searchText, initiallyExpanded]);

  const directMatch =
    searchActive &&
    (node.name.toLowerCase().includes(searchText!.toLowerCase()) ||
      String(node.metadata?.jobId ?? "").includes(searchText!));

  const getIcon = (type?: string) => {
    switch (type) {
      case "CHAIN":
        return <AccountTreeIcon fontSize="small" />;

      case "STEP":
        return <SettingsIcon fontSize="small" />;

      case "CHAIN_CALL":
        return <LinkIcon fontSize="small" />;

      default:
        return <DescriptionIcon fontSize="small" />;
    }
  };

  return (
    <div>
      <div
        onClick={selectNode}
        style={{
          cursor: "pointer",
          padding: "4px 8px",
          userSelect: "none",

          borderRadius: "4px",

          backgroundColor: isSelected
            ? "rgba(25,118,210,0.18)"
            : directMatch
            ? "rgba(255,235,59,0.25)"
            : "transparent",

          borderLeft: isSelected
            ? "4px solid #1976d2"
            : "4px solid transparent",

          fontWeight: isSelected ? 600 : 400,

          display: "flex",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <span
          onClick={toggleExpanded}
          style={{
            cursor: hasChildren ? "pointer" : "default",

            width: "18px",
            display: "inline-flex",
            justifyContent: "center",
          }}
        >
          {hasChildren ? (expanded ? "▼" : "▶") : "•"}
        </span>

        {getIcon(node.metadata?.type)}

        <span
          style={{
            flex: 1,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {node.metadata?.jobId}
          {" - "}
          {node.name}

          {hasChildren && <> ({node.children.length})</>}
        </span>
      </div>

      {expanded && (
        <div
          style={{
            marginLeft: "10px",
          }}
        >
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              selectedNode={selectedNode}
              onNodeSelected={onNodeSelected}
              expandAll={expandAll}
              searchText={searchText}
            />
          ))}
        </div>
      )}
    </div>
  );
}
