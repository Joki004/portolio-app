import React, { useEffect } from "react";
import Dialog from "@mui/material/Dialog";
import MuiButton from "@mui/material/Button";
import { useElements } from "../functions/context";
import backgroundImage from "../../assets/sam-quek-0qHN3cX1M0U-unsplash.jpg";
import ToggleRight from "../../assets/boxicons-2.1.4/boxicons-2.1.4/svg/regular/bx-toggle-right.svg?react";
import ToggleLeft from "../../assets/boxicons-2.1.4/boxicons-2.1.4/svg/regular/bx-toggle-left.svg?react";
// Look-alike of the former react-bootstrap modal and buttons.
const closeIcon = (
  <svg viewBox="0 0 16 16" fill="#000" width="1em" height="1em" aria-hidden="true">
    <path d="M.293.293a1 1 0 0 1 1.414 0L8 6.586 14.293.293a1 1 0 1 1 1.414 1.414L9.414 8l6.293 6.293a1 1 0 0 1-1.414 1.414L8 9.414l-6.293 6.293a1 1 0 0 1-1.414-1.414L6.586 8 .293 1.707a1 1 0 0 1 0-1.414z" />
  </svg>
);

const dialogSx = {
  "& .MuiDialog-container": { alignItems: "flex-start" },
  "& .MuiDialog-paper": {
    margin: "1.75rem auto",
    width: "calc(100% - 1rem)",
    maxWidth: "500px",
    backgroundColor: "#fff",
    backgroundImage: "none",
    boxShadow: "none",
    border: "1px solid rgba(0, 0, 0, 0.175)",
    borderRadius: "0.5rem",
    overflow: "hidden",
  },
  "& .MuiBackdrop-root": { backgroundColor: "rgba(0, 0, 0, 0.5)" },
};

const buttonSx = (bg, hoverBg, border, hoverBorder, focusRgb) => ({
  padding: "0.375rem 0.75rem",
  margin: "0.25rem",
  minWidth: 0,
  fontFamily: "inherit",
  fontSize: "1rem",
  fontWeight: 400,
  lineHeight: 1.5,
  textTransform: "none",
  color: "#fff",
  backgroundColor: bg,
  border: `1px solid ${border}`,
  borderRadius: "0.375rem",
  boxShadow: "none",
  transition:
    "color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out",
  "&:hover": {
    backgroundColor: hoverBg,
    borderColor: hoverBorder,
    boxShadow: "none",
  },
  "&:focus-visible": {
    boxShadow: `0 0 0 0.25rem rgba(${focusRgb}, .5)`,
  },
});

export function SettingModal({ show, handleClose, handleShow }) {
  const {
    darkMode,
    updateDarkMode,
    mainColor10Lighter,
    mainColor,
    updateColor,
    updatesideBarBackground,
    backgroundColorBody,
    updateBackgroundColor,
  } = useElements();

  const Modalstyle = {
    body: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "flex-start",
      gap: "10px",
    },
    Modal: {
      backgroundColor:
        darkMode === true
          ? "var(--dark-theme-surface)"
          : "var(--light-theme-surface)",
      color:
        darkMode === true
          ? "var(--light-theme-surface)"
          : "var(--dark-theme-status-bar)",
    },
    darkMode: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",

      "&>*": {
        gap: "0px",
      },
    },
    darkModeButton: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",

      cursor: "pointer",
    },
    sideBarBackground: {
      display: "flex",
      width: "100%",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",

      "&>*": {
        gap: "0px",
      },
    },
    sideBarBackgroundoptions: {
      display: "flex",
      flexDirection: "row",
      width: "50%",
      alignItems: "center",
      padding: "10px",
      gap: "10px",
      justifyContent: "space-between",
    },
    sideBarBackgroundButtons: {
      height: "30px",
      width: "70px",
      borderRadius: "8px",
      border: "1px solid",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      cursor: "pointer",
    },
    outlines: {
      height: "40px",
      width: "40px",
      borderRadius: "50%",
      cursor: "pointer",
    },
    outlinesBox: {
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      width: "100%",
      alignItems: "center",
      padding: "10px",
      gap: "10px",
      justifyContent: "flex-start",
    },
  };

  const handleDrakModeClick = () => {
    updateDarkMode();
  };

  useEffect(() => {}, [darkMode, backgroundColorBody]);

  const colorButtons = [
    { backgroundColorVariable: "var(--primary-color)", colorName: "primary" },
    { backgroundColorVariable: "var(--secondary-color)", colorName: "secondary" },
    { backgroundColorVariable: "var(--quaternary-color)", colorName: "quaternary" },
    { backgroundColorVariable: "var(--quinary-color)", colorName: "quinary" },
  ];

  return (
    <>
      <Dialog open={Boolean(show)} onClose={handleClose} sx={dialogSx}>
        <div
          style={{
            ...Modalstyle.Modal,
            display: "flex",
            flexShrink: 0,
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1rem",
            borderBottom: "1px solid #dee2e6",
          }}
        >
          <div
            style={{
              margin: 0,
              fontSize: "min(calc(1.275rem + 0.3vw), 1.5rem)",
              fontWeight: 500,
              lineHeight: 1.5,
            }}
          >
            Settings
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={handleClose}
            style={{
              boxSizing: "content-box",
              width: "1em",
              height: "1em",
              padding: "0.5rem",
              margin: "-0.5rem -0.5rem -0.5rem auto",
              fontSize: "1rem",
              border: 0,
              borderRadius: "0.375rem",
              background: "transparent",
              opacity: 0.5,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {closeIcon}
          </button>
        </div>
        <div style={{ ...Modalstyle.Modal, padding: "1rem" }}>
          <div style={{ ...Modalstyle.body }}>
            <div style={{ ...Modalstyle.darkMode }}>
              <p>Dark mode :</p>
              <div>
                {darkMode === true ? (
                  <div
                    style={{ ...Modalstyle.darkModeButton }}
                    onClick={handleDrakModeClick}
                  >
                    <ToggleRight
                      style={{
                        fill: mainColor10Lighter,
                        width: "70px",
                        height: "70px",
                      }}
                    />
                  </div>
                ) : (
                  <div
                    style={{ ...Modalstyle.darkModeButton }}
                    onClick={handleDrakModeClick}
                  >
                  <ToggleLeft
                      style={{
                        fill: mainColor10Lighter,
                        width: "70px",
                        height: "70px",
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
            <div style={{ ...Modalstyle.sideBarBackground }}>
              {" "}
              <div>SideBar Background:</div>
              <div style={{ ...Modalstyle.sideBarBackgroundoptions }}>
                {" "}
                <button
                  onClick={() => updatesideBarBackground("regular")}
                  style={{
                    ...Modalstyle.sideBarBackgroundButtons,
                    borderColor: darkMode
                      ? "var(--light-theme-surface)"
                      : "var(--dark-theme-status-bar)",
                  }}
                >
                  Regular
                </button>
                <button
                  onClick={() => updatesideBarBackground("color")}
                  style={{
                    ...Modalstyle.sideBarBackgroundButtons,
                    backgroundColor: mainColor10Lighter,
                    borderColor: "none",
                  }}
                >
                  color
                </button>
                <button
                  onClick={() => updatesideBarBackground("image")}
                  style={{
                    ...Modalstyle.sideBarBackgroundButtons,
                    backgroundImage: `url(${backgroundImage})`,
                    backgroundPosition: "center",
                    backgroundSize: "cover", // Adjust the size of the background image
                    backgroundRepeat: "no-repeat",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "white",
                  }}
                >
                  image
                </button>
              </div>
            </div>
            <div style={{ ...Modalstyle.sideBarBackground }}>
              {" "}
              <div>Background:</div>
              <div style={{ ...Modalstyle.sideBarBackgroundoptions }}>
                {" "}
                <button
                  style={{
                    ...Modalstyle.sideBarBackgroundButtons,
                    borderColor: darkMode
                      ? "var(--light-theme-surface)"
                      : "var(--dark-theme-status-bar)",
                  }}
                  onClick={() => updateBackgroundColor("regular")}
                >
                  Regular
                </button>
                <button
                  style={{
                    ...Modalstyle.sideBarBackgroundButtons,
                    backgroundColor: mainColor10Lighter,
                    borderColor: "none",
                  }}
                  onClick={() => updateBackgroundColor("paralax")}
                >
                  Paralax
                </button>
              </div>
            </div>

            <div style={{ ...Modalstyle.sideBarBackground }}>
              <div>Colors :</div>
              <span style={{ ...Modalstyle.outlinesBox }}>
                {colorButtons.map(({ backgroundColorVariable, colorName }) => (
                  <button
                    key={colorName} // Unique key for each button
                    style={{
                      ...Modalstyle.outlines,
                      backgroundColor: backgroundColorVariable,
                    }}
                    onClick={() => updateColor(backgroundColorVariable)}
                  ></button>
                ))}
              </span>
            </div>
          </div>
        </div>
        <div
          style={{
            ...Modalstyle.Modal,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "flex-end",
            padding: "0.75rem",
            borderTop: "1px solid #dee2e6",
          }}
        >
          <MuiButton
            disableRipple
            onClick={handleClose}
            sx={buttonSx("#6c757d", "#5c636a", "#6c757d", "#565e64", "130, 138, 145")}
          >
            Close
          </MuiButton>
          <MuiButton
            disableRipple
            onClick={handleClose}
            sx={buttonSx("#0d6efd", "#0b5ed7", "#0d6efd", "#0a58ca", "49, 132, 253")}
            style={{ backgroundColor: mainColor }}
          >
            Ok
          </MuiButton>
        </div>
      </Dialog>
    </>
  );
}
