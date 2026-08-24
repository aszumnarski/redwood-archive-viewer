import type { ArchiveJob } from "./ArchiveJob";

export interface ArchiveNode {

    id: string;

    name: string;

    job: ArchiveJob;

    children: ArchiveNode[];
}