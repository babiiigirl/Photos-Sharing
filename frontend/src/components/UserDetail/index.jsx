import React, { useState, useEffect } from "react";

import { Typography } from "@mui/material";

import "./styles.css";

import { Link , useParams} from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState({});
  useEffect(() => {
    fetchModel(`http://localhost:8080/user/${userId}`).then((data) => {
      setUser(data);
    });
  }, [userId]);
  return (
    <>
      {/* <Typography variant="body1">
        This should be the UserDetail view of the PhotoShare app. Since it is
        invoked from React Router the params from the route will be in property match.
        So this should show details of user: {user.userId}.
        You can fetch the model for the user from models.userModel.
      </Typography> */}

      <h2>
        {user.first_name} {user.last_name}
      </h2>

      <ul style={{ listStyle: "none", paddingLeft: 0, lineHeight: "1.8em" }}>
        <li>
          <strong>Occupation:</strong> {user.occupation}
        </li>
        <li>
          <strong>Location:</strong> {user.location}
        </li>
        <li>
          <strong>Description:</strong> {user.description}
        </li>
      </ul>

      <Link to={`/photosOfUser/${user._id}`}> View photos </Link>
    </>
  );
}

export default UserDetail;
