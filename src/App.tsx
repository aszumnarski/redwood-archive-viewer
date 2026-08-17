import { useState } from "react";

import ArchiveUploader from "./components/ArchiveUploader";
import ArchiveTree from "./components/ArchiveTree";
import ManifestView from "./components/ManifestView";
import JobDetails from "./components/JobDetails";
import FileViewer from "./components/FileViewer";

import type { Archive } from "./models/Archive";
import type { ArchiveNode } from "./models/ArchiveNode";

function App() {

    const [archive, setArchive] =
        useState<Archive>();

    const [selectedNode, setSelectedNode] =
        useState<ArchiveNode>();

    const [selectedFileContent,
        setSelectedFileContent] =
        useState<string>();

    const openFile = async (
        zipPath: string
    ) => {

        if (!archive?.zip) {
            return;
        }

        const zipEntry =
            archive.zip.file(zipPath);

        if (!zipEntry) {
            return;
        }

        const content =
            await zipEntry.async("text");

        setSelectedFileContent(content);
    };

    return (
        <div style={{ padding: "20px" }}>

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

                        {selectedFileContent && (
                            <FileViewer
                                content={selectedFileContent}
                            />
                        )}

                    </div>

                </div>
            )}

        </div>
    );
}

export default App;