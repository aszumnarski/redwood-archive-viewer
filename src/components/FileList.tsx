import type { JobFileMetadata } from "../models/JobFileMetadata";
import {
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText
} from "@mui/material";

import DescriptionIcon
    from "@mui/icons-material/Description";

import TableChartIcon
    from "@mui/icons-material/TableChart";

import ArchiveIcon
    from "@mui/icons-material/Archive";

import PictureAsPdfIcon
    from "@mui/icons-material/PictureAsPdf";

import InsertPhotoIcon
    from "@mui/icons-material/InsertPhoto";

    const getFileIcon = (
        fileName: string
    ) => {
    
        const lower =
            fileName.toLowerCase();
    
        if (lower.endsWith(".xlsx")) {
            return <TableChartIcon />;
        }
    
        if (lower.endsWith(".pdf")) {
            return <PictureAsPdfIcon />;
        }
    
        if (
            lower.endsWith(".png") ||
            lower.endsWith(".jpg") ||
            lower.endsWith(".jpeg")
        ) {
            return <InsertPhotoIcon />;
        }
    
        if (lower.endsWith(".zip")) {
            return <ArchiveIcon />;
        }
    
        return <DescriptionIcon />;
    };

interface Props {
  files: JobFileMetadata[];
  selectedFile?: JobFileMetadata;
  onFileSelected: (file: JobFileMetadata) => void;
}

export default function FileList({ files, selectedFile, onFileSelected }: Props) {
    return (

        <List dense>
    
            {files.map(file => (
    
                <ListItemButton
                
                    key={file.zipPath}
                    selected={
                        
                        selectedFile?.zipPath ===
                        
                        file.zipPath
                        
                        }
                    onClick={() => onFileSelected(file)}
                >
    
                    <ListItemIcon>
                        {getFileIcon(file.name)}
                    </ListItemIcon>
    
                    <ListItemText
                        primary={file.name}
                    />
    
                </ListItemButton>
    
            ))}
    
        </List>
    
    );
}
