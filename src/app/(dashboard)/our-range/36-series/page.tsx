"use client";

import {
  Box,
  Grid,
  Modal,
  Typography,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from "@mui/material";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";

const images = [
  {
    id: 1,
    src: "/images/36series-1.png",
    alt: "Main View",
  },
  {
    id: 2,
    src: "/images/36series-2.png",
    alt: "Interior View",
  },
  {
    id: 3,
    src: "/images/36series-3.png",
    alt: "Exterior View",
  },
];

const details = [
  { spec: "Width", value: "3.6m" },
  {
    spec: "Available Lengths",
    value: "3.6m (1 Room)",
  },
  {
    spec: "",
    value: "5.4m (1 Room)",
  },
  {
    spec: "",
    value: "7.6mm (2 Room)",
  },
  { spec: "Porch", value: "None, 1.2m, 1.8m or 2.4m" },
  { spec: "Soffit", value: "None or 0.2m" },
  { spec: "Framing Material", value: "Timber, 90mm" },
  { spec: "Roof Structure", value: "Right to Left Monopitch" },
  { spec: "", value: "Left To Right Monopitch" },
  { spec: "", value: "Gable End" },
  { spec: "Roof Pitch", value: "0 to 15°" },
  { spec: "Wall Height", value: "2.4m" },
  { spec: "Main Cladding", value: "Nu-wall Aluminium, Hardie Titan Board" },
  {
    spec: "Porch Cladding",
    value: "Main Cladding or Cedar Vertical or Horizontal",
  },
  { spec: "Roofing Type", value: "Colorsteel Maxx" },
  { spec: "Roofing Type", value: "Corrugate, 5 Rib" },
  { spec: "Flooring", value: "Plywood with vinyl Overlay or Carpet" },
  { spec: "Insulation", value: "R2.6 Walls, R3.6 Ceiling" },

  { spec: "Windows", value: "Double-glazed Aluminium" },
  { spec: "Transport", value: "Delivery, Category 2 Load" },
  { spec: "Compliance", value: "NZ Building Code Compliant" },
];

const ThirtySixSeries = () => {
  const [openImage, setOpenImage] = useState<string | null>(null);

  return (
    <Box display="flex" justifyContent="center">
      <Box p={4} maxWidth={900} width="100%">
        <Typography variant="h4" gutterBottom>
          36 Series
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 8, md: 8 }}>
            <Box
              component="img"
              src={images[0].src}
              alt={images[0].alt}
              width="100%"
              sx={{
                borderRadius: 1,
                boxShadow: 3,
                cursor: "pointer",
                bgcolor: "background.paper",
              }}
              onClick={() => setOpenImage(images[0].src)}
            />
          </Grid>
          <Grid
            size={{ xs: 4, md: 4 }}
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: { xs: "flex-start", md: "flex-end" },
              gap: 2,
            }}
          >
            {images.slice(1).map((img) => (
              <Box
                key={img.id}
                sx={{ position: "relative", cursor: "pointer" }}
                onClick={() => setOpenImage(img.src)}
              >
                <Box
                  component="img"
                  src={img.src}
                  alt={img.alt}
                  width="100%"
                  sx={{
                    borderRadius: 1,
                    boxShadow: 1,
                    bgcolor: "background.paper",
                  }}
                />
                <IconButton
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 4,
                    right: 4,
                    bgcolor: "rgba(255,255,255,0.7)",
                  }}
                >
                  <ZoomInIcon />
                </IconButton>
              </Box>
            ))}
          </Grid>
        </Grid>
        <Box fontSize={12}>
          Model Shown: 7.6m long, 1.2m porch, No soffit, 8 Degree Monopitch,
          Nu-wall & Cedar Cladding
        </Box>
        <Box mt={4} pb={4}>
          <Typography variant="h6" gutterBottom>
            Specifications & Options
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table size="small" aria-label="technical specs">
              <TableBody>
                {details.map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell
                      component="th"
                      scope="row"
                      sx={{ fontWeight: 600, width: "40%" }}
                    >
                      {row.spec}
                    </TableCell>
                    <TableCell>{row.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
        <Modal open={!!openImage} onClose={() => setOpenImage(null)}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              bgcolor: "background.paper",
              boxShadow: 24,
              p: 2,
              width: "95%",
              height: "95%",
              maxWidth: 700,
              maxHeight: 700,
              outline: "none",
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
            }}
          >
            <IconButton
              onClick={() => setOpenImage(null)}
              sx={{ position: "absolute", top: 8, right: 8 }}
            >
              <CloseIcon />
            </IconButton>
            <Box
              component="img"
              src={openImage!}
              alt="Expanded view"
              sx={{ maxHeight: "80vh", maxWidth: "100%", borderRadius: 2 }}
            />
          </Box>
        </Modal>
      </Box>
    </Box>
  );
};

export default ThirtySixSeries;
