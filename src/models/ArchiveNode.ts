import type { JobMetadata } from "./JobMetadata";

export interface ArchiveNode {
    id: string;
    name: string;
    path: string;
  
    metadata?: JobMetadata;
  
    children: ArchiveNode[];
  }