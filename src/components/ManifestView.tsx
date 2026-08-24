import {
  Card,
  CardContent,
  Typography
} from "@mui/material";

import type { Manifest } from "../models/Manifest";

interface Props {
  manifest: Manifest;
}

export default function ManifestView({
  manifest
}: Props) {

  const rootJob = manifest.jobs.find(
    job => job.jobId === manifest.rootJobId
  );

  return (
    <Card sx={{ mt: 2 }}>
      <CardContent>

        <Typography variant="h6">
          📦 {rootJob?.jobDefinition ?? "Unknown"}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          Root Job: {manifest.rootJobId}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          Archive Version: {manifest.archiveVersion}
        </Typography>

      </CardContent>
    </Card>
  );
}