import { useState } from "react";

import ArchiveUploader from "./components/ArchiveUploader";
import ArchiveTree from "./components/ArchiveTree";
import ManifestView from "./components/ManifestView";
import JobDetails from "./components/JobDetails";
import FileViewer from "./components/FileViewer";
import BinaryFileView from "./components/BinaryFileView";

import type { Archive } from "./models/Archive";
import type { ArchiveNode } from "./models/ArchiveNode";
import type { JobFileMetadata } from "./models/JobFileMetadata";

const MAX_PREVIEW_SIZE = 500_000;

function App() {

    const [archive, setArchive] =
        useState<Archive>();

    const [selectedNode, setSelectedNode] =
        useState<ArchiveNode>();

    const [selectedFile,
        setSelectedFile] =
        useState<JobFileMetadata>();

    const [selectedFileContent,
        setSelectedFileContent] =
        useState<string>();

    const [selectedBinaryFile,
        setSelectedBinaryFile] =
        useState<JobFileMetadata>();

    const isTextFile = (
        fileName: string
    ): boolean => {

        const lower =
            fileName.toLowerCase();

        return (
            lower.endsWith(".log") ||
            lower.endsWith(".txt") ||
            lower.endsWith(".csv") ||
            lower.endsWith(".json") ||
            lower.endsWith(".xml") ||
            lower.endsWith(".rtx") ||
            lower.endsWith(".properties") ||
            lower.endsWith(".yaml") ||
            lower.endsWith(".yml") ||
            lower.endsWith(".sql") ||
            lower.endsWith(".html") ||
            lower.endsWith(".htm") ||
            lower.endsWith(".md") ||
            lower.endsWith(".out") ||
            lower.endsWith(".err")
        );
    };

    const openFile = async (
        file: JobFileMetadata
    ) => {

        if (!archive?.zip) {
            return;
        }

        setSelectedFile(file);

        setSelectedBinaryFile(undefined);
        setSelectedFileContent(undefined);

        if (!isTextFile(file.name)) {

            setSelectedBinaryFile(file);

            return;
        }

        const zipEntry =
            archive.zip.file(file.zipPath);

        if (!zipEntry) {
            return;
        }

        let content =
            await zipEntry.async("text");

        if (content.length > MAX_PREVIEW_SIZE) {

            content =
                content.substring(
                    0,
                    MAX_PREVIEW_SIZE
                ) +
                "\n\n" +
                "----------------------------------------\n" +
                "FILE PREVIEW TRUNCATED\n" +
                "Only the first " +
                MAX_PREVIEW_SIZE +
                " characters are displayed.\n" +
                "Use Download to access the full file.\n" +
                "----------------------------------------";
        }

        setSelectedFileContent(content);
    };

    const downloadFile = async (
        zipPath: string,
        fileName: string
    ) => {

        if (!archive?.zip) {
            return;
        }

        const zipEntry =
            archive.zip.file(zipPath);

        if (!zipEntry) {
            return;
        }

        const blob =
            await zipEntry.async("blob");

        const url =
            URL.createObjectURL(blob);

        const a =
            document.createElement("a");

        a.href = url;
        a.download = fileName;

        document.body.appendChild(a);

        a.click();

        document.body.removeChild(a);

        URL.revokeObjectURL(url);
    };

    return (
        <div
            style={{
                padding: "20px"
            }}
        >
            <h1>Redwood Archive Viewer</h1>

            <ArchiveUploader
                onArchiveLoaded={setArchive}
            />

            {archive?.manifest && (
                <ManifestView
                    manifest={archive.manifest}
                />
            )}

            {archive?.rootNode && (

                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        marginTop: "20px"
                    }}
                >

                    <div
                        style={{
                            width: "35%"
                        }}
                    >
                        <ArchiveTree
                            rootNode={archive.rootNode}
                            onNodeSelected={setSelectedNode}
                        />
                    </div>

                    <div
                        style={{
                            width: "65%"
                        }}
                    >

                        {selectedNode && (

                            <JobDetails
                                node={selectedNode}
                                onFileSelected={openFile}
                            />

                        )}

                        {selectedFileContent &&
                            selectedFile && (

                            <FileViewer
                                fileName={
                                    selectedFile.name
                                }
                                content={
                                    selectedFileContent
                                }
                                onDownload={() =>
                                    downloadFile(
                                        selectedFile.zipPath,
                                        selectedFile.name
                                    )
                                }
                            />

                        )}

                        {selectedBinaryFile && (

                            <BinaryFileView
                                fileName={
                                    selectedBinaryFile.name
                                }
                                onDownload={() =>
                                    downloadFile(
                                        selectedBinaryFile.zipPath,
                                        selectedBinaryFile.name
                                    )
                                }
                            />

                        )}

                    </div>

                </div>

            )}

        </div>
    );
}

export default App;