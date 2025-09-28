"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Container,
} from "@mui/material";

// Define a type for a single card's properties
interface SeriesCardData {
  title: string;
  description: string;
  imageUrls: string[];
  path: string;
}
import Link from "next/link";

interface OurRangeProps {}

interface RangeCardProps {
  data: SeriesCardData;
}

const OurRange: React.FC<OurRangeProps> = () => {
  const seriesData: SeriesCardData[] = [
    {
      title: "25 & 25M Series",
      description:
        "The 25 and 25M Series offer compact, mobile solutions with the option of built on a robust trailer. Ideal for ease of transport, site offices, or small living spaces, they feature lightweight construction and smart use of space.",
      imageUrls: [
        "/images/coming_soon.jpg", // Image 1 for 25/25M
        "/images/coming_soon.jpg", // Image 2 for 25/25M
        "/images/coming_soon.jpg", // Image 3 for 25/25M
      ],
      path: "/our-range/36-series",
    },
    {
      title: "30 Series",
      description:
        "The 30 Series delivers a well-balanced footprint with a 3.0m width. Designed for comfort and versatility, it suits a range of uses and is built using proven, traditional timber construction methods.",
      imageUrls: [
        "/images/coming_soon.jpg", // Image 1 for 30
        "/images/coming_soon.jpg", // Image 2 for 30
      ],
      path: "/our-range/36-series",
    },
    {
      title: "36 Series",
      description:
        "With its extra-wide 3.6m layout, the 36 Series provides generous space for living or working. Constructed using traditional timber methods, it’s ideal for those wanting more room.",
      imageUrls: [
        "/images/36series-1.png", // Image 1 for 36
        "/images/36series-2.png", // Image 2 for 36 (assuming you have more images)
        "/images/36series-3.png", // Placeholder if you only have 2 local and want 3
      ],
      path: "/our-range/36-series",
    },
  ];

  return (
    <Box sx={{ py: 8, textAlign: "center" }}>
      <Container maxWidth="lg">
        <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 6 }}>
          Our Product Range
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {seriesData.map((series, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              {" "}
              {/* Responsive grid item */}
              <RangeCard data={series} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default OurRange;

const RangeCard: React.FC<RangeCardProps> = ({ data }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % data.imageUrls.length
      );
    }, 4000); // Change image every 4 seconds (4000ms)

    return () => clearInterval(interval); // Cleanup on component unmount
  }, [data.imageUrls]); // Re-run effect if imageUrls array changes

  return (
    <Card
      sx={(theme) => ({
        // Use a function to access the theme
        height: "100%", // Make cards same height
        width: "100%", // Make the card take up 100% of its grid item's width
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: 3, // MUI shadow level
        borderRadius: 1, // MUI border radius
        transition: "transform 0.2s",
        "&:hover": { transform: "scale(1.02)" },
        // Dark mode border
        ...(theme.palette.mode === "dark" && {
          border: "2px solid rgba(255, 255, 255, 0.1)", // Gray border with some transparency
        }),
      })}
    >
      <CardMedia
        component="img"
        height="200"
        image={data.imageUrls[currentImageIndex]} // Use the current image from the array
        alt={data.title}
        sx={{
          pt: 2,
          objectFit: "contain", // Ensure image is not trimmed
        }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h3" gutterBottom>
          {data.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {data.description}
        </Typography>
      </CardContent>
      <Box sx={{ p: 2, pt: 0 }}>
        <Link href={data.path} passHref>
          <Button variant="contained" color="primary" fullWidth>
            Learn More
          </Button>
        </Link>
      </Box>
    </Card>
  );
};
// --- End New RangeCard Component ---
