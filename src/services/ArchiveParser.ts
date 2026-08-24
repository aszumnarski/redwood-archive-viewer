import JSZip from "jszip";

import type { Archive } from "../models/Archive";
import type { Manifest } from "../models/Manifest";

import { ArchiveTreeBuilder }
    from "./ArchiveTreeBuilder";

export class ArchiveParser {

    async parse(
        file: File
    ): Promise<Archive> {

        const zip =
            await JSZip.loadAsync(file);

        const manifestEntry =
            zip.file("manifest.json");

        if (!manifestEntry) {
            throw new Error(
                "manifest.json not found"
            );
        }

        const manifest: Manifest =
            JSON.parse(
                await manifestEntry.async("text")
            );

        const rootNode =
            new ArchiveTreeBuilder()
                .build(manifest);

        return {
            manifest,
            rootNode,
            zip
        };
    }
}