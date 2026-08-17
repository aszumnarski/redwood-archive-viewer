import {
  Box,
  Divider,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

import type { ArchiveNode } from "../models/ArchiveNode";
import type { JobFileMetadata } from "../models/JobFileMetadata";

import FileList from "./FileList";

interface Props {
  node: ArchiveNode;
  selectedFile?: JobFileMetadata;
  onFileSelected: (file: JobFileMetadata) => void;
}

export default function JobDetails({
  node,
  selectedFile,
  onFileSelected,
}: Props) {
  const metadata = node.metadata;

  if (!metadata) {
    return <Typography>No metadata available.</Typography>;
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        {metadata.jobDefinition}
      </Typography>

      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        {metadata.type}
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <Typography variant="h6" gutterBottom>
        Metadata
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography>
          <strong>Job Id:</strong> {metadata.jobId}
        </Typography>

        <Typography>
          <strong>Unique Id:</strong> {metadata.uniqueId}
        </Typography>

        <Typography>
          <strong>Status:</strong> {metadata.status}
        </Typography>

        <Typography>
          <strong>Owner:</strong> {metadata.owner}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <Typography variant="h6" gutterBottom>
        Timing
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography>
          <strong>Submit:</strong> {metadata.submitTime}
        </Typography>

        <Typography>
          <strong>Start:</strong> {metadata.startTime}
        </Typography>

        <Typography>
          <strong>End:</strong> {metadata.endTime}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <Typography variant="h6" gutterBottom>
        Statistics
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography>
          <strong>Parameters:</strong> {metadata.parameters?.length ?? 0}
        </Typography>

        <Typography>
          <strong>Files:</strong> {metadata.files?.length ?? 0}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <Typography variant="h6" gutterBottom>
        Parameters
      </Typography>

      <TableContainer component={Paper} sx={{ mb: 3, maxHeight: 300 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>In Value</TableCell>
              <TableCell>Out Value</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {metadata.parameters?.map((parameter) => (
              <TableRow key={parameter.name}>
                <TableCell sx={{ width: "30%" }}>{parameter.name}</TableCell>

                <TableCell
                  sx={{
                    width: "35%",
                    wordBreak: "break-word",
                    whiteSpace: "normal",
                  }}
                >
                  {parameter.inValue}
                </TableCell>

                <TableCell
                  sx={{
                    width: "35%",
                    wordBreak: "break-word",
                    whiteSpace: "normal",
                  }}
                >
                  {parameter.outValue}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Divider sx={{ mb: 2 }} />

      <Typography variant="h6" gutterBottom>
        Files
      </Typography>

      <FileList
        files={metadata.files}
        selectedFile={selectedFile}
        onFileSelected={onFileSelected}
      />
    </Box>
  );
}
