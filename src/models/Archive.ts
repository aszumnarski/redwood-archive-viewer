import type { Manifest } from "./Manifest";
import type { ArchiveNode } from "./ArchiveNode";
import type JSZip from "jszip";

export interface Archive {
    manifest?: Manifest;
    tree?: string;
    rootNode?: ArchiveNode;

    zip?: JSZip;
}