export const apps = [
  {
    slug: "ten-and-twins",
    name: "Ten & Twin",
    platform: "iPhone & iPad",
    operatingSystem: "iOS, iPadOS",
    applicationCategory: "GameApplication",
    applicationSubCategory: "Number Puzzle",
    isAccessibleForFree: true,
    description:
      "A number puzzle. Match equal numbers or pairs that add up to 10 to clear the board.",
    featureList: [
      "Match equal numbers or pairs summing to 10",
      "Offline play with no account required",
      "Local on-device game saves",
    ],
    icon: "/apps/match-two/icon.png",
    iconWebp: "/apps/match-two/icon-120.webp",
  },
  {
    slug: "voxaview",
    name: "VoxaView",
    platform: "iPhone, iPad & Android",
    operatingSystem: "iOS, iPadOS, Android",
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Scientific & Medical Image Viewer",
    isAccessibleForFree: true,
    description:
      "Inspect and measure scientific images on your device. Open DICOM, NIfTI, and raw image data, annotate regions, and export measurements.",
    featureList: [
      "Open DICOM, NIfTI, and raw image data",
      "Annotate regions of interest",
      "Export measurements to CSV",
      "Local on-device image processing",
    ],
    icon: "/apps/voxaview/icon.png",
    iconWebp: "/apps/voxaview/icon-120.webp",
  },
] as const;
