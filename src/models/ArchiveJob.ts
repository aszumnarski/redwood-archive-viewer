import type { ArchiveFile } from "./ArchiveFile";
import type { ArchiveParameter } from "./ArchiveParameter";

export interface ArchiveJob {

    jobId: number;

    parentJobId?: number;

    jobDefinition: string;

    status?: string;

    parameters: ArchiveParameter[];

    files: ArchiveFile[];

    type: string;

    uniqueId: number;

    owner: string;

    submitTime: string;

    startTime: string;

    endTime: string;
}