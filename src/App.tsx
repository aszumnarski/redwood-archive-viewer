import { useMemo, useState } from "react";

import {
  ThemeProvider,
  CssBaseline,
  IconButton,
  Button,
  TextField,
} from "@mui/material";

import DarkModeIcon from "@mui/icons-material/DarkMode";

import LightModeIcon from "@mui/icons-material/LightMode";

import { darkTheme, lightTheme } from "./theme";

import { Box, Card, CardContent, Typography } from "@mui/material";

import ArchiveUploader from "./components/ArchiveUploader";
import ArchiveTree from "./components/ArchiveTree";
import ManifestView from "./components/ManifestView";
import JobDetails from "./components/JobDetails";
import FileViewer from "./components/FileViewer";
import BinaryFileView from "./components/BinaryFileView";

import type { Archive } from "./models/Archive";
import type { ArchiveNode } from "./models/ArchiveNode";
import type { ArchiveFile } from "./models/ArchiveFile";
import { ArchiveStatisticsService } from "./services/ArchiveStatisticsService";
import StatisticsView from "./components/StatisticsView";

const MAX_PREVIEW_SIZE = 500_000;

function App() {
  const [archive, setArchive] = useState<Archive>();

  const [selectedNode, setSelectedNode] = useState<ArchiveNode>();

  const [selectedFile, setSelectedFile] = useState<ArchiveFile>();

  const [selectedFileContent, setSelectedFileContent] = useState<string>();

  const [selectedBinaryFile, setSelectedBinaryFile] =
    useState<ArchiveFile>();

  const [darkMode, setDarkMode] = useState(false);

  const [expandAll, setExpandAll] = useState(false);
  const [treeVersion, setTreeVersion] = useState(0);

  const [searchText, setSearchText] = useState("");

  const isTextFile = (fileName: string): boolean => {
    const lower = fileName.toLowerCase();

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

  const theme = useMemo(() => (darkMode ? darkTheme : lightTheme), [darkMode]);

  const openFile = async (file: ArchiveFile) => {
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

    const zipEntry = archive.zip.file(file.archivePath);

    if (!zipEntry) {
      return;
    }

    let content = await zipEntry.async("text");

    if (content.length > MAX_PREVIEW_SIZE) {
      content =
        content.substring(0, MAX_PREVIEW_SIZE) +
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

  const downloadFile = async (zipPath: string, fileName: string) => {
    if (!archive?.zip) {
      return;
    }

    const zipEntry = archive.zip.file(zipPath);

    if (!zipEntry) {
      return;
    }

    const blob = await zipEntry.async("blob");

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = fileName;

    document.body.appendChild(a);

    a.click();

    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  };

  const statistics = archive?.rootNode
    ? new ArchiveStatisticsService().calculate(archive.rootNode)
    : undefined;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box
        sx={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          p: 2,
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h5">Redwood Archive Viewer</Typography>

          <IconButton onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Box>

        <ArchiveUploader onArchiveLoaded={setArchive} />

        {archive?.manifest && (
          <Box sx={{ mt: 2 }}>
            <ManifestView manifest={archive.manifest} />
          </Box>
        )}

        {statistics && <StatisticsView statistics={statistics} />}

        {archive?.rootNode && (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "30% 35% 35%",
              gap: 2,
              mt: 2,

              flex: 1,
              minHeight: 0,
            }}
          >
            {/* Tree */}

            <Card
              sx={{
                height: "100%",
                minHeight: 0,
              }}
            >
              <CardContent
                sx={{
                  height: "100%",
                  overflowY: "auto",
                  overflowX: "hidden",
                  boxSizing: "border-box",
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Archive Tree
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  label="Search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
                <Box
                  sx={{
                    display: "flex",
                    gap: 1,
                    mb: 1,
                  }}
                >
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => {
                      setExpandAll(true);
                      setTreeVersion((v) => v + 1);
                    }}
                  >
                    Expand All
                  </Button>

                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => {
                      setExpandAll(false);
                      setTreeVersion((v) => v + 1);
                    }}
                  >
                    Collapse All
                  </Button>
                </Box>
                <ArchiveTree
                  rootNode={archive.rootNode}
                  selectedNode={selectedNode}
                  onNodeSelected={setSelectedNode}
                  expandAll={expandAll}
                  treeVersion={treeVersion}
                  searchText={searchText}
                />
              </CardContent>
            </Card>

            {/* Details */}

            <Card
              sx={{
                height: "100%",
                minHeight: 0,
              }}
            >
              <CardContent
                sx={{
                  height: "100%",
                  overflow: "auto",
                  boxSizing: "border-box",
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Job Details
                </Typography>

                {selectedNode ? (
                  <JobDetails
                    node={selectedNode}
                    selectedFile={selectedFile}
                    onFileSelected={openFile}
                  />
                ) : (
                  <Typography>Select a node from the tree.</Typography>
                )}
              </CardContent>
            </Card>

            {/* Preview */}

            <Card
              sx={{
                height: "100%",
                minHeight: 0,
              }}
            >
              <CardContent
                sx={{
                  height: "100%",
                  overflow: "auto",
                  boxSizing: "border-box",
                }}
              >
                <Typography variant="h6" gutterBottom>
                  File Preview
                </Typography>

                {selectedFileContent && selectedFile && (
                  <FileViewer
                    fileName={selectedFile.name}
                    content={selectedFileContent}
                    onDownload={() =>
                      downloadFile(selectedFile.archivePath, selectedFile.name)
                    }
                  />
                )}

                {selectedBinaryFile && (
                  <BinaryFileView
                    fileName={selectedBinaryFile.name}
                    onDownload={() =>
                      downloadFile(
                        selectedBinaryFile.archivePath,
                        selectedBinaryFile.name
                      )
                    }
                  />
                )}
              </CardContent>
            </Card>
          </Box>
        )}
      </Box>
    </ThemeProvider>
  );
}

export default App;
