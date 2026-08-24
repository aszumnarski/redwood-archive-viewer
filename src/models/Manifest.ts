import type { ArchiveJob } from "./ArchiveJob";

export interface Manifest {
    archiveVersion: number;
    rootJobId: number;
    jobs: ArchiveJob[];
}
