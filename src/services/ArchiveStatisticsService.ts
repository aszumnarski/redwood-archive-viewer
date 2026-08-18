import type { ArchiveNode } from "../models/ArchiveNode";
import type { ArchiveStatistics } from "../models/ArchiveStatistics";

export class ArchiveStatisticsService {

    calculate(root: ArchiveNode): ArchiveStatistics {

        const stats: ArchiveStatistics = {
            jobCount: 0,
            fileCount: 0,
            parameterCount: 0,
            maxDepth: 0,

            chainCount: 0,
            stepCount: 0,
            chainCallCount: 0,
            jobTypeCount: 0
        };

        this.visit(root, 1, stats);

        return stats;
    }

    private visit(
        node: ArchiveNode,
        depth: number,
        stats: ArchiveStatistics
    ): void {

        stats.jobCount++;

        stats.maxDepth =
            Math.max(
                stats.maxDepth,
                depth
            );

        const metadata =
            node.metadata;

        if (metadata) {

            stats.fileCount +=
                metadata.files?.length ?? 0;

            stats.parameterCount +=
                metadata.parameters?.length ?? 0;

            switch (metadata.type) {

                case "CHAIN":
                    stats.chainCount++;
                    break;

                case "STEP":
                    stats.stepCount++;
                    break;

                case "CHAIN_CALL":
                    stats.chainCallCount++;
                    break;

                default:
                    stats.jobTypeCount++;
            }
        }

        node.children.forEach(child =>
            this.visit(
                child,
                depth + 1,
                stats
            )
        );
    }
}