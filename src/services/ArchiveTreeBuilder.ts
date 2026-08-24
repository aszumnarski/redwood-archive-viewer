import type { ArchiveNode } from "../models/ArchiveNode";
import type { Manifest } from "../models/Manifest";

export class ArchiveTreeBuilder {

    build(
        manifest: Manifest
    ): ArchiveNode {

        const nodeMap =
            new Map<number, ArchiveNode>();

        let rootNode:
            ArchiveNode | undefined;

        for (const job of manifest.jobs) {

            nodeMap.set(
                job.jobId,
                {
                    id: String(job.jobId),
                    name: job.jobDefinition,
                    job,
                    children: []
                }
            );
        }

        for (const job of manifest.jobs) {

            const node =
                nodeMap.get(job.jobId);

            if (!node) {
                continue;
            }

            if (job.parentJobId == null) {
                rootNode = node;
                continue;
            }

            const parent =
                nodeMap.get(
                    job.parentJobId
                );

            parent?.children.push(node);
        }

        if (!rootNode) {
            throw new Error(
                "Root node not found"
            );
        }

        return rootNode;
    }
}