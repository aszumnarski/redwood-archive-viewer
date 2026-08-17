import JSZip from "jszip";
import type { Archive } from "../models/Archive";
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
            const manifestText = await manifestEntry.async("text");
            manifest = JSON.parse(manifestText);
        }

        if (treeEntry) {
            tree = await treeEntry.async("text");
        }

        return {
            manifest,
            tree
        };
    }
}