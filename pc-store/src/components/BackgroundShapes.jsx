import React from "react";
import {
  FiTool,
  FiCpu,
  FiSettings,
  FiMonitor,
  FiZap,
  FiBox,
  FiHardDrive,
  FiCode,
  FiMessageCircle,
  FiCloud,
  FiWifi,
} from "react-icons/fi";

import "../styles/backgroundshapes.css";

const shapeSets = {
  home: [
    FiTool,
    FiCpu,
    FiSettings,
    FiMonitor,
    FiZap,
    FiBox,
    FiHardDrive,
    FiCode,
    FiMessageCircle,
    FiCloud,
    FiWifi,
  ],

  maintenance: [
    FiTool,
    FiSettings,
    FiHardDrive,
    FiCpu,
    FiZap,
    FiTool,
    FiSettings,
    FiCpu,
  ],

  consultation: [
    FiMessageCircle,
    FiCloud,
    FiWifi,
    FiCode,
    FiMessageCircle,
    FiCloud,
  ],

  assembly: [
    FiCpu,
    FiMonitor,
    FiBox,
    FiHardDrive,
    FiZap,
    FiCpu,
    FiMonitor,
    FiBox,
  ],
};

function BackgroundShapes({ type = "home" }) {
  const icons = shapeSets[type] || shapeSets.home;

  return (
    <div
      className={`background-shapes background-shapes-${type}`}
      aria-hidden="true"
    >
      {icons.map((Icon, index) => (
        <div
          key={index}
          className={`background-shape shape-${index + 1}`}
        >
          <Icon />
        </div>
      ))}
    </div>
  );
}

export default BackgroundShapes;