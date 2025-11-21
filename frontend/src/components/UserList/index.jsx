import React, { useState, useEffect } from "react";

import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";

import { Link } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";
// import models from "../../modelData/models";

/**
 * Define UserList, a React component of Project 4.
 */
function UserList() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetchModel('http://localhost:8080/user/list').then((data) => {
      setUsers(data);
    });
  }, []);
  return (
    <div>
      <List component="nav">
        {users.map((item) => (
          <>
            <li key={item._id}>
              <Link to={`/user/${item._id}`}>
                <ListItemText primary={item.first_name} />
              </Link>
              <Divider />
            </li>
          </>
        ))}
      </List>
    </div>
  );
}

export default UserList;
