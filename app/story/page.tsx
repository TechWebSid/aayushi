import type { Metadata } from "next";
import AayushiStoryPage from "../components/AayushiStoryPage";

export const metadata: Metadata = {
  title: "Aayushi's Story — Mobile Edition",
  description:
    "An interactive Instagram Story-style tribute for Aayushi with her photos and playful praise.",
};

export default function StoryRoute() {
  return <AayushiStoryPage />;
}
