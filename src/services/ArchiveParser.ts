import JSZip from "jszip";

import type { Archive } from "../models/Archive";
import type { ArchiveNode } from "../models/ArchiveNode";
import type { JobMetadata } from "../models/JobMetadata";
import type { Manifest } from "../models/Manifest";

export class ArchiveParser {

    async parse(file: File): Promise<Archive> {

        const zip = await JSZip.loadAsync(file);

        const manifestEntry = Object.values(zip.files)
            .find(entry => entry.name.endsWith("manifest.json"));

        const treeEntry = Object.values(zip.files)
            .find(entry => entry.name.endsWith("tree.txt"));

        let manifest: Manifest | undefined;
        let tree: string | undefined;

        if (manifestEntry) {
            manifest = JSON.parse(
                await manifestEntry.async("text")
            );
        }

        if (treeEntry) {
            tree = await treeEntry.async("text");
        }

        const jobEntries = Object.values(zip.files)
            .filter(entry => entry.name.endsWith("job.json"));

        const nodeMap = new Map<string, ArchiveNode>();

        //
        // Pass 1 - Create all nodes
        //
        for (const entry of jobEntries) {

            const metadataText =
                await entry.async("text");

            const metadata: JobMetadata =
                JSON.parse(metadataText);

            const node: ArchiveNode = {
                id: String(metadata.jobId),
                name: metadata.jobDefinition,
                path: entry.name,
                metadata,
                children: []
            };

            nodeMap.set(entry.name, node);
        }

        //
        // Pass 2 - Build hierarchy
        //
        let rootNode: ArchiveNode | undefined;

        for (const node of nodeMap.values()) {

            const lastSlash =
                node.path.lastIndexOf("/");

            const folderPath =
                node.path.substring(0, lastSlash);

            const parentFolderSlash =
                folderPath.lastIndexOf("/");

            if (parentFolderSlash < 0) {
                rootNode = node;
                continue;
            }

            const parentJobJson =
                folderPath.substring(0, parentFolderSlash)
                + "/job.json";

            const parentNode =
                nodeMap.get(parentJobJson);

            if (parentNode) {
                parentNode.children.push(node);
            } else {
                rootNode = node;
            }
        }

        return {
            manifest,
            tree,
            rootNode,
            zip
        };
    }
}