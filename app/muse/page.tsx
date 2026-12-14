import type { Metadata } from "next";
import MuseFlirtPage from "../components/MuseFlirtPage";

export const metadata: Metadata = {
  title: "The Crimson Exhibit — For Aayushi",
  description:
    "Four museum moments in crimson and golden moonlight—playful, confident, and entirely about Aayushi.",
};

export default function MusePage() {
  return <MuseFlirtPage />;
}
