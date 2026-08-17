import { Box, Button, Paper, Typography } from "@mui/material";

interface Props {
  fileName: string;
  content: string;
  onDownload: () => void;
}

export default function FileViewer({ fileName, content, onDownload }: Props) {
  const wasTruncated = content.includes("FILE PREVIEW TRUNCATED");

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h6">📄 {fileName}</Typography>

        <Box
          sx={{
            display: "flex",
            gap: 1,
          }}
        >
          <Button
            variant="outlined"
            size="small"
            onClick={() => navigator.clipboard.writeText(content)}
          >
            Copy
          </Button>

          <Button variant="outlined" size="small" onClick={onDownload}>
            Download
          </Button>
        </Box>
      </Box>

      {wasTruncated && (
        <Typography
          sx={{
            mb: 2,
            color: "warning.main",
          }}
        >
          Preview truncated. Download the file to view the complete contents.
        </Typography>
      )}

      <Paper
        variant="outlined"
        sx={{
          p: 2,
          maxHeight: "65vh",
          overflow: "auto",
          backgroundColor: "background.default",
        }}
      >
        <pre
          style={{
            margin: 0,

            fontFamily: "Consolas, Monaco, 'Courier New', monospace",

            fontSize: "13px",

            lineHeight: "1.4",

            whiteSpace: "pre-wrap",

            wordBreak: "break-word",
          }}
        >
          {content}
        </pre>
      </Paper>
    </Box>
  );
}
