import {
    Card,
    CardContent,
    Grid,
    Typography
} from "@mui/material";

import type { ArchiveStatistics }
    from "../models/ArchiveStatistics";

interface Props {
    statistics: ArchiveStatistics;
}

export default function StatisticsView({
    statistics
}: Props) {

    const item = (
        label: string,
        value: number
    ) => (

        <Grid size={2}>
            <Typography
                variant="subtitle2"
                color="text.secondary"
            >
                {label}
            </Typography>

            <Typography variant="h5">
                {value}
            </Typography>
        </Grid>

    );

    return (

        <Card sx={{ mt: 2 }}>

            <CardContent>

                <Grid container spacing={3}>

                    {item("Jobs",
                        statistics.jobCount)}

                    {item("Files",
                        statistics.fileCount)}

                    {item("Parameters",
                        statistics.parameterCount)}

                    {item("Depth",
                        statistics.maxDepth)}

                    {item("Chains",
                        statistics.chainCount)}

                    {item("Steps",
                        statistics.stepCount)}

                </Grid>

            </CardContent>

        </Card>

    );
}