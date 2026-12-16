"use client";

import { Flex, theme } from "antd";
import { GameCraftIntro } from "../../../components/features/home/GameCraftIntro";
import { AboutUs } from "../../../components/features/home/AboutUs";
import { OnlineWorkshop } from "../../../components/features/workshops/OnlineWorkshop";
import Wave from "../../../components/common/Wave";
import { useResponsive } from "../../../lib/hooks/useResponsive";
import { customColors } from "../../../config/colors";

const { useToken } = theme;

export default function HomePage() {
  const { token } = useToken();
  const screens = useResponsive();
  const homeViewPadding = screens.lg ? "3rem 5rem" : "3rem 2rem";

  return (
    <>
      <Flex
        align="center"
        justify="center"
        vertical
        style={{
          width: "100%",
        }}
      >
        {/* Intro Section */}
        <GameCraftIntro
          padding={homeViewPadding}
          backgroundColor={token.colorPrimary}
        />

        {/* Presentation Section */}
        <OnlineWorkshop
          padding={homeViewPadding}
          backgroundColor={customColors.colorAction}
        />
        <Wave width="100%" height="auto" fill={customColors.colorAction} />

        {/* About Us Section */}
        <AboutUs padding={homeViewPadding} backgroundColor={"transparent"} />
      </Flex>
    </>
  );
}
