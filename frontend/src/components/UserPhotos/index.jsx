import React, { useState, useEffect } from "react";

import { Typography } from "@mui/material";

import "./styles.css";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  useEffect(() => {
    fetchModel(`http://localhost:8080/photosOfUser/${userId}`).then((data) => {
      setPhotos(data);
    });
  }, [userId]);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const dd = String(date.getDate()).padStart(2, '0');
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const yyyy = date.getFullYear();
    const time = date.toLocaleTimeString();
    return `${dd}/${mm}/${yyyy}, ${time}`;
  };

  return (
    <>
      {/* <Typography variant="body1">
        This should be the UserPhotos view of the PhotoShare app. Since it is
        invoked from React Router the params from the route will be in property
        match. So this should show details of user:
        {user.userId}. You can fetch the model for the user
        from models.photoOfUserModel(userId):
      </Typography> */}

      <h2> </h2>
      
      {photos.map((photo) => (
        <div key={photo._id}>
          <img src={require(`../../images/${photo.file_name}`)} alt={photo.file_name} />
          <p>Uploaded on: {formatDate(photo.date_time)}</p>

          {photo.comments && photo.comments.length > 0 ? (
            <div>
              <h4>Comments:</h4>
              <ul>
                {photo.comments.map((comment) => (
                  <li key={comment._id}>
                    <p>{formatDate(comment.date_time)}</p>
                    <Link to={`/user/${comment.user._id}`}>
                      {comment.user.first_name} {comment.user.last_name}
                    </Link>
                    <p>{comment.comment}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null} 
        </div>
      ))}
    </>
  );
}

export default UserPhotos;
