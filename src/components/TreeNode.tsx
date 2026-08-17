import { useState } from "react";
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
}

export default function TreeNode({
  node,
  selectedNode,
  onNodeSelected,
  initiallyExpanded = false,
}: Props) {
  const [expanded, setExpanded] = useState(initiallyExpanded);

  const hasChildren = node.children.length > 0;

  const isSelected = selectedNode?.id === node.id;

  const handleClick = () => {
    onNodeSelected(node);

    if (hasChildren) {
      setExpanded(!expanded);
    }
  };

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
        onClick={handleClick}
        style={{
          cursor: "pointer",
          padding: "4px 8px",
          userSelect: "none",

          borderRadius: "4px",

          backgroundColor: isSelected ? "rgba(25,118,210,0.18)" : "transparent",

          borderLeft: isSelected
            ? "4px solid #1976d2"
            : "4px solid transparent",
          fontWeight: isSelected ? 600 : 400,
          display: "flex",
          alignItems: "center",
          gap: "4px",
        }}
      >
        {hasChildren ? (expanded ? "▼" : "▶") : "•"}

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
            />
          ))}
        </div>
      )}
    </div>
  );
}
