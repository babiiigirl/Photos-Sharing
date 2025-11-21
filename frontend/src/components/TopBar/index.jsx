import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";

import "./styles.css";
import models from "../../modelData/models";

function TopBar() {
  const location = useLocation();
  const [type, id] = location.pathname.split("/").filter(Boolean);
  
  let rightTitle = "Photo Sharing";
  if (type === "users") {
    if (id) {
      const user = models.userModel(id);
      if (user) rightTitle = `${user.first_name} ${user.last_name}`;
    } else {
      rightTitle = "Users";
    }
  } else if (type === "photos" && id) {
    const user = models.userModel(id);
    if (user) rightTitle = `Photos of ${user.first_name} ${user.last_name}`;
  }

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar className="topbar-toolbar">
        <Typography variant="h6" className="topbar-title">
          Pham Thi Le Quyen
        </Typography>

        <Typography variant="subtitle1" className="topbar-context">
          {rightTitle}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
