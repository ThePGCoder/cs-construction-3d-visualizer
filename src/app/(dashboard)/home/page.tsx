"use client";

import {
  Box,
  Typography,
  CircularProgress,
  Grid,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  Stack,
  Switch, // Import Switch
} from "@mui/material";

import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Sky, useProgress } from "@react-three/drei";
import dynamic from "next/dynamic";

const RhinoModelScene = dynamic(
  () => import("../home/components/RhinoModelScene"),
  {
    ssr: false,
  }
);

interface ModelWithLoaderProps {
  modelPath: string;
  textureConfig: {
    materialName: string;
    textureUrl: string;
    repeatPerMeter?: number;
    rotation?: number;
  }[];
  address: string; // New prop to display the selected address
  buildingType?: string; // New optional prop for building type (carport/garage)
  onBuildingTypeChange?: (event: React.ChangeEvent<HTMLInputElement>) => void; // New prop for switch handler
  onReturnToAddresses: () => void; // New prop for return button
  cameraPosition: [number, number, number]; // New prop for camera position
}

function ModelWithLoader({
  modelPath,
  textureConfig,
  address,
  buildingType,
  onBuildingTypeChange,
  onReturnToAddresses,
  cameraPosition, // Destructure cameraPosition
}: ModelWithLoaderProps) {
  const { progress } = useProgress();
  const [showDetails, setShowDetails] = useState(false);

  // Toggle function
  const handleToggleDetails = () => {
    setShowDetails((prev) => !prev);
  };

  return (
    <>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          top: 0,
          height: "100svh",
          overflow: "hidden",
        }}
      >
        <Canvas shadows camera={{ position: cameraPosition, fov: 50 }}>
          <Environment preset="city" />
          <Sky />
          <React.Suspense fallback={null}>
            <RhinoModelScene
              modelPath={modelPath}
              textureConfig={textureConfig}
            />
          </React.Suspense>
        </Canvas>

        <Box
          sx={(theme) => ({
            position: "absolute",
            bottom: 16,
            left: 16,
            // Adjust background color based on theme mode
            bgcolor:
              theme.palette.mode === "dark"
                ? "rgba(0, 0, 0, 0.6)" // Darker, semi-transparent for dark mode
                : "rgba(255, 255, 255, 0.8)", // Lighter, semi-transparent for light mode
            // Adjust text color based on theme mode
            color:
              theme.palette.mode === "dark"
                ? theme.palette.text.primary // Use primary text color for dark mode (usually white/light grey)
                : theme.palette.text.primary, // Use primary text color for light mode (usually black/dark grey)
            p: 2,
            borderRadius: 1,
            zIndex: 5,
            textAlign: "left",
            fontFamily: "monospace",
          })}
        >
          <Typography
            variant="subtitle1"
            component="div"
            fontFamily="inter"
            sx={{ fontWeight: "bold", mb: 1 }}
          >
            {address}
            {address === "68 Renown Rd" && buildingType && (
              <Typography
                component="span"
                variant="subtitle2"
                sx={{ ml: 1, color: "text.secondary" }}
              >
                ({buildingType})
              </Typography>
            )}
          </Typography>

          <Stack direction="row" spacing={1} alignItems="center" mb={1}>
            <Button
              variant="outlined"
              size="small"
              onClick={handleToggleDetails}
              sx={{ fontFamily: "inter", textTransform: "none" }}
            >
              {showDetails ? "Hide Details" : "Show Details"}
            </Button>
          </Stack>

          {/* Show switch only for 68 Renown Rd and if onBuildingTypeChange is provided */}
          {address === "68 Renown Rd" && onBuildingTypeChange && (
            <Box sx={{ mb: 1 }}>
              {" "}
              {/* Wrap in Box for its own line and margin */}
              <Typography variant="caption" sx={{ fontFamily: "inter", mr: 1 }}>
                Carport
              </Typography>
              <Switch
                checked={buildingType === "Garage"}
                onChange={onBuildingTypeChange}
                name="buildingTypeSwitch"
                color="primary"
                size="small"
              />
              <Typography variant="caption" sx={{ fontFamily: "inter", ml: 1 }}>
                Garage
              </Typography>
            </Box>
          )}

          {showDetails && (
            <Box
              sx={{
                maxHeight: "300px", // Set a max height for scrolling
                overflowY: "auto", // Enable vertical scrolling
                maxWidth: 250, // Slightly increase max width for more content
                pr: 1, // Add some padding-right for scrollbar if it appears
              }}
            >
              <Grid container spacing={0.5}>
                {/* Example of conditional details for 60 Westmeath St */}
                {address === "60 Westmeath St" && (
                  <>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Proposed Deck:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        9m x 4m (Stained Finish Shown)
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Balustrade:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        150mm x 50mm Hand Rail, 40mm x 40mm Batten
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Notes:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        Raised bed of drainage metal to ensure not exceeding
                        1.5m
                      </Typography>
                    </Grid>
                  </>
                )}
                {/* Conditional details for 68 Renown Rd - Carport */}
                {address === "68 Renown Rd" && buildingType === "Carport" && (
                  <>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Size:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        40 m2
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Consent:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        Not required (under 40sqm) - check with council.
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Roof:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        3 degree slope, 5 rib steel roofing
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Doors:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        Sectional garage doors
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Framing:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        90 x 45 timber
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Sides:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        3 sided, 1 open side
                      </Typography>
                    </Grid>
                  </>
                )}
                {/* Conditional details for 68 Renown Rd - Garage */}
                {address === "68 Renown Rd" && buildingType === "Garage" && (
                  <>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Size:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        48 m2
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Consent:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        Required
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Doors:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        Sectional garage doors, new french doors.
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Roof:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        Butynol membrane on 1.5 degree slope, internal box
                        gutter
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Deck:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        Floating on rubber blocks
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Balustrade:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        Modular glass
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Structure Walls:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        90 x 45 timber
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Roof Framing:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        240 x 45 timber
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter", fontWeight: "bold" }}
                      >
                        Notes:
                      </Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography
                        variant="caption"
                        sx={{ fontFamily: "inter" }}
                      >
                        Aim for no engineer, pending if slab previously signed
                        off. Middle dividing wall to avoid steel beam.
                      </Typography>
                    </Grid>
                  </>
                )}
              </Grid>
            </Box>
          )}
          {/* Moved outside the Stack to ensure it's on a new line */}
          <Button
            variant="contained" // Changed to contained for solid button
            size="small"
            onClick={onReturnToAddresses}
            sx={{
              fontFamily: "inter",
              textTransform: "none",
              mt: 2, // Increased margin-top to separate it
              width: "fit-content", // Ensure button doesn't stretch
            }}
          >
            Return to Addresses
          </Button>
        </Box>

        {progress < 100 && (
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              bgcolor: "transparent",
              color: "text.primary",
              zIndex: 10,
            }}
          >
            <CircularProgress
              variant="determinate"
              value={progress}
              size={80}
              thickness={5}
              color="primary"
              sx={{ mb: 2 }}
            />
            <Typography variant="h5">{Math.round(progress)}%</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
              Loading Model...
            </Typography>
          </Box>
        )}
      </Box>
    </>
  );
}

const Home: React.FC = () => {
  const [showAddressModal, setShowAddressModal] = useState(true);
  const [selectedModelPath, setSelectedModelPath] = useState<string | null>(
    null
  );
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [renownBuildingType, setRenownBuildingType] =
    useState<string>("Carport"); // State for carport/garage switch
  const [currentCameraPosition, setCurrentCameraPosition] = useState<
    [number, number, number]
  >([-100, 150, 150]); // Default camera position for Westmeath

  const westmeathTextureConfig = [
    {
      materialName: "Tineo Polished",
      textureUrl: "/textures/Tineo_100_DP.jpg",
      repeatPerMeter: 0.1,
      rotation: 90,
    },
    {
      materialName: "183", // Assuming this is a roof texture
      textureUrl: "/textures/roof.jpg",
      repeatPerMeter: 0.1,
      rotation: 90,
    },
    {
      materialName: "Bubinga polished",
      textureUrl: "/textures/Bubinga_100_DP.jpg",
      repeatPerMeter: 0.001,
      rotation: 0,
    },
    {
      materialName: "Grass bright",
      textureUrl: "/textures/Grass bright_250_DB.jpg",
      repeatPerMeter: 0.0005,
      rotation: 90,
    },
    {
      materialName: "Concrete rusty",
      textureUrl: "/textures/Concrete rusty_600_DB.jpg",
      repeatPerMeter: 0.0005,
      rotation: 90,
    },
    {
      materialName: "Bamboo",
      textureUrl: "/textures/Bamboo.png",
      repeatPerMeter: 0.001,
      rotation: 0,
    },
    {
      materialName: "Small stones",
      textureUrl: "/textures/Small stones_300_DB.jpg",
      repeatPerMeter: 0.001,
      rotation: 0,
    },
  ];

  const renownCarportTextureConfig = [
    {
      materialName: "Bubinga polished",
      textureUrl: "/textures/Bubinga_100_DP.jpg",
      repeatPerMeter: 0.001,
      rotation: 0,
    },
  ];

  const renownGarageTextureConfig = [
    {
      materialName: "Bubinga polished",
      textureUrl: "/textures/Bubinga_100_DP.jpg",
      repeatPerMeter: 0.001,
      rotation: 0,
    },
    // Add more texture configurations specific to rg1.3dm if needed
  ];

  const handleAddressSelect = (address: string) => {
    if (address === "60 Westmeath St") {
      setSelectedModelPath("/models/wm.3dm");
      setSelectedAddress("60 Westmeath St");
      setCurrentCameraPosition([-100, 150, 150]); // Camera for Westmeath
    } else if (address === "68 Renown Rd") {
      // Set initial model based on current renownBuildingType state
      setSelectedModelPath(
        renownBuildingType === "Carport" ? "/models/rcp.3dm" : "/models/rg1.3dm"
      );
      setSelectedAddress("68 Renown Rd");
      // Set camera for Renown Rd (almost 180 degrees opposite of default)
      setCurrentCameraPosition([100, 150, -150]);
    }
    setShowAddressModal(false);
  };

  const handleBuildingTypeChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newBuildingType = event.target.checked ? "Garage" : "Carport";
    setRenownBuildingType(newBuildingType);
    // Update model path immediately when the switch is toggled
    setSelectedModelPath(
      newBuildingType === "Carport" ? "/models/rcp.3dm" : "/models/rg1.3dm"
    );
  };

  const handleReturnToAddresses = () => {
    setSelectedModelPath(null);
    setSelectedAddress(null);
    setRenownBuildingType("Carport"); // Reset building type for next selection
    setShowAddressModal(true);
    setCurrentCameraPosition([-100, 150, 150]); // Reset camera to default for modal
  };

  return (
    <Box>
      {selectedModelPath && selectedAddress ? (
        <ModelWithLoader
          modelPath={selectedModelPath}
          textureConfig={
            selectedAddress === "60 Westmeath St"
              ? westmeathTextureConfig
              : selectedModelPath === "/models/rcp.3dm"
              ? renownCarportTextureConfig
              : renownGarageTextureConfig
          }
          address={selectedAddress}
          buildingType={
            selectedAddress === "68 Renown Rd" ? renownBuildingType : undefined
          }
          onBuildingTypeChange={
            selectedAddress === "68 Renown Rd"
              ? handleBuildingTypeChange
              : undefined
          }
          onReturnToAddresses={handleReturnToAddresses}
          cameraPosition={currentCameraPosition} // Pass cameraPosition
        />
      ) : (
        <Dialog open={showAddressModal} disableEscapeKeyDown>
          <DialogTitle>Choose Address</DialogTitle>
          <DialogContent>
            <Typography>
              Please select which address model you would like to view:
            </Typography>
            <Stack gap={2} pt={2}>
              <Button
                variant="contained"
                onClick={() => handleAddressSelect("60 Westmeath St")}
              >
                60 Westmeath St
              </Button>
              <Button
                variant="contained"
                onClick={() => handleAddressSelect("68 Renown Rd")}
              >
                68 Renown Rd
              </Button>
            </Stack>
          </DialogContent>
        </Dialog>
      )}
    </Box>
  );
};

export default Home;
