import React from "react";
import { Box, Chip } from "@mui/material";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import AnimationRoundedIcon from "@mui/icons-material/AnimationRounded";
import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";

import { useElements } from "../../utils/functions/context";

import DotNetIcon from "../../assets/svg/NETcore.svg?react";
import SqlServerIcon from "../../assets/svg/MicrosoftSQLServer.svg?react";
import ReactIcon from "../../assets/svg/React.svg?react";
import SpringBootIcon from "../../assets/svg/Spring.svg?react";
import PostgreSQLIcon from "../../assets/svg/PostgresSQL.svg?react";
import KotlinIcon from "../../assets/svg/Kotlin.svg?react";
import CSharpIcon from "../../assets/svg/CSharp.svg?react";
import NextJSIcon from "../../assets/svg/NextJS.svg?react";
import PostmanIcon from "../../assets/svg/Postman.svg?react";
import SwaggerIcon from "../../assets/svg/Swagger.svg?react";
import ExpoIcon from "../../assets/svg/Expo.svg?react";
import PythonIcon from "../../assets/svg/Python.svg?react";

import AndroidIcon from "../../assets/boxicons-2.1.4/boxicons-2.1.4/svg/logos/bxl-android.svg?react";
import FirebaseIcon from "../../assets/boxicons-2.1.4/boxicons-2.1.4/svg/logos/bxl-firebase.svg?react";
import GitHubIcon from "../../assets/boxicons-2.1.4/boxicons-2.1.4/svg/logos/bxl-github.svg?react";
import HtmlIcon from "../../assets/boxicons-2.1.4/boxicons-2.1.4/svg/logos/bxl-html5.svg?react";
import CssIcon from "../../assets/boxicons-2.1.4/boxicons-2.1.4/svg/logos/bxl-css3.svg?react";
import JavaIcon from "../../assets/boxicons-2.1.4/boxicons-2.1.4/svg/logos/bxl-java.svg?react";
import JavaScriptIcon from "../../assets/boxicons-2.1.4/boxicons-2.1.4/svg/logos/bxl-javascript.svg?react";
import NodeIcon from "../../assets/boxicons-2.1.4/boxicons-2.1.4/svg/logos/bxl-nodejs.svg?react";
import TypeScriptIcon from "../../assets/boxicons-2.1.4/boxicons-2.1.4/svg/logos/bxl-typescript.svg?react";

const iconStyle = {
  width: 20,
  height: 20,
  flexShrink: 0,
};

const svgIcon = (component) => (
  <Box component={component} sx={iconStyle} />
);

const technologyIcons = {
  React: svgIcon(ReactIcon),
  "React Native": svgIcon(ReactIcon),
  "Next.js": svgIcon(NextJSIcon),
  "Next.js API": svgIcon(NextJSIcon),
  JavaScript: svgIcon(JavaScriptIcon),
  TypeScript: svgIcon(TypeScriptIcon),
  HTML: svgIcon(HtmlIcon),
  CSS: svgIcon(CssIcon),
  NodeJs: svgIcon(NodeIcon),
  "Node.js": svgIcon(NodeIcon),
  Java: svgIcon(JavaIcon),
  JavaFX: svgIcon(JavaIcon),
  FXML: <CodeRoundedIcon sx={iconStyle} />,
  Android: svgIcon(AndroidIcon),
  Firebase: svgIcon(FirebaseIcon),
  "Firebase Authentication": svgIcon(FirebaseIcon),
  "Firebase Realtime Database": svgIcon(FirebaseIcon),
  NoSQL: <StorageRoundedIcon sx={iconStyle} />,
  Postman: svgIcon(PostmanIcon),
  Swagger: svgIcon(SwaggerIcon),
  GitHub: svgIcon(GitHubIcon),
  ".NET": svgIcon(DotNetIcon),
  "ASP.NET Core": svgIcon(DotNetIcon),
  "Blazor WebAssembly": svgIcon(DotNetIcon),
  "Entity Framework Core": svgIcon(DotNetIcon),
  "SQL Server": svgIcon(SqlServerIcon),
  "Spring Boot": svgIcon(SpringBootIcon),
  PostgreSQL: svgIcon(PostgreSQLIcon),
  Postgresql: svgIcon(PostgreSQLIcon),
  Kotlin: svgIcon(KotlinIcon),
  "C#": svgIcon(CSharpIcon),
  Room: <StorageRoundedIcon sx={iconStyle} />,
  ViewModel: <AccountTreeRoundedIcon sx={iconStyle} />,
  LiveData: <AccountTreeRoundedIcon sx={iconStyle} />,
  "Material UI": <PaletteRoundedIcon sx={iconStyle} />,
  "Framer Motion": <AnimationRoundedIcon sx={iconStyle} />,
  Expo: svgIcon(ExpoIcon),
  Python: svgIcon(PythonIcon),
};

export const Technologies = ({
  technologies = [],
  justifyContent = "flex-start",
  limit,
}) => {
  const { darkMode } = useElements();
  const visibleTechnologies = limit
    ? technologies.slice(0, limit)
    : technologies;

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent,
        gap: "8px",
      }}
    >
      {visibleTechnologies.map((technology) => (
        <Chip
          key={technology}
          size="small"
          label={technology}
          icon={technologyIcons[technology] || <CodeRoundedIcon sx={iconStyle} />}
          sx={{
            minHeight: 32,
            maxWidth: "100%",
            paddingRight: "3px",
            borderRadius: "999px",
            color: darkMode ? "rgba(255,255,255,0.9)" : "#344054",
            backgroundColor: darkMode
              ? "rgba(255,255,255,0.09)"
              : "#eef1f8",
            fontWeight: 650,
            "& .MuiChip-icon": {
              marginLeft: "8px",
            },
          }}
        />
      ))}
    </Box>
  );
};