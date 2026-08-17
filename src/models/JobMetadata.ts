import type { JobFileMetadata } from "./JobFileMetadata";
import type { JobParameter } from "./JobParameter";

export interface JobMetadata {

    jobId: number;
    uniqueId: number;

    jobDefinition: string;
    description: string;

    status: string;
    owner: string;

    submitTime: string;
    startTime: string;
    endTime: string;

    type: string;

    fileCount: number;

    files: JobFileMetadata[];

    parameters: JobParameter[];
}