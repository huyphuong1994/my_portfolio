import { JetBrains_Mono } from "next/font/google";

/**
 * JetBrains Mono — our single typeface.
 * Portfolio is a terminal, so everything sings in monospace.
 */
export const jetbrains = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});
