import type { ArchiveNode } from "./ArchiveNode";
import type { Manifest } from "./Manifest";

export interface Archive {
  manifest?: Manifest;
  tree?: string;
  rootNode?: ArchiveNode;
}