import { Button, Stack, Typography } from "@mui/material";

import { useState } from "react";

import type { Archive } from "../models/Archive";
import { ArchiveParser } from "../services/ArchiveParser";
interface Props {
  onArchiveLoaded: (archive: Archive) => void;
}

export default function ArchiveUploader({ onArchiveLoaded }: Props) {
  const [fileName, setFileName] = useState("");

  const parser = new ArchiveParser();

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setFileName(file.name);

    const archive = await parser.parse(file);

    onArchiveLoaded(archive);
  };

  return (
    <Stack direction="row" spacing={2} sx={{
        alignItems: "center"
        }}>
      <Button variant="contained" component="label">
        Open Archive
        <input hidden type="file" accept=".zip" onChange={handleUpload} />
      </Button>

      <Typography variant="body2" color="text.secondary">
        {fileName || "No archive selected"}
      </Typography>
    </Stack>
  );
}
