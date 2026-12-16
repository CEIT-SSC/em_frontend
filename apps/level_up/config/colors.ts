// Custom brand colors inspired by the FutureWeb webinar poster
export const customColors = {
  colorAction: "#DC3626", // Laravel & Rust vermilion red-orange
  colorPrimary: "#23264D", // Deep PHP origami indigo
  colorOfflineWorkshop: "#0F6B88", // Go gopher deep cerulean teal
} as const;


export type CustomColors = typeof customColors;
