import { Card, CardContent, Typography } from "@mui/material";

import type { Manifest } from "../models/Manifest";

interface Props {
  manifest: Manifest;
}

export default function ManifestView({ manifest }: Props) {
  return (
    <Card sx={{ mt: 2 }}>
      <CardContent>
        <Typography variant="h6">📦 {manifest.rootJobDefinition}</Typography>

        <Typography variant="body2" color="text.secondary">
          Root Job: {manifest.rootJobId}
          {" | "}
          Jobs: {manifest.jobCount}
          {" | "}
          Files: {manifest.fileCount}
        </Typography>
      </CardContent>
    </Card>
  );
}
