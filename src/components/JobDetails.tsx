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
import type { ArchiveFile } from "../models/ArchiveFile";

import FileList from "./FileList";

interface Props {
  node: ArchiveNode;
  selectedFile?: ArchiveFile;
  onFileSelected: (file: ArchiveFile) => void;
}

export default function JobDetails({
  node,
  selectedFile,
  onFileSelected,
}: Props) {
  const job = node.job;

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        {job.jobDefinition}
      </Typography>

      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        {job.type}
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <Typography variant="h6" gutterBottom>
        Metadata
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography>
          <strong>Job Id:</strong> {job.jobId}
        </Typography>

        <Typography>
          <strong>Unique Id:</strong> {job.uniqueId}
        </Typography>

        <Typography>
          <strong>Status:</strong> {job.status}
        </Typography>

        <Typography>
          <strong>Owner:</strong> {job.owner}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <Typography variant="h6" gutterBottom>
        Timing
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography>
          <strong>Submit:</strong> {job.submitTime}
        </Typography>

        <Typography>
          <strong>Start:</strong> {job.startTime}
        </Typography>

        <Typography>
          <strong>End:</strong> {job.endTime}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <Typography variant="h6" gutterBottom>
        Statistics
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography>
          <strong>Parameters:</strong> {job.parameters?.length ?? 0}
        </Typography>

        <Typography>
          <strong>Files:</strong> {job.files?.length ?? 0}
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
            {job.parameters?.map((parameter) => (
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
        files={job.files}
        selectedFile={selectedFile}
        onFileSelected={onFileSelected}
      />
    </Box>
  );
}
