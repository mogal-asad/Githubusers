import React, { useContext } from "react";
  import {Card} from "@mui/material";
  import {CardContent} from "@mui/material";
  import {CardActions} from "@mui/material";
  import {Typography} from "@mui/material";
  import {Button} from "@mui/material";
  import {Avatar} from "@mui/material";
  import {Box} from "@mui/material";
  import {List} from "@mui/material";
  import {ListItem} from "@mui/material";
  import {ListItemText} from "@mui/material";
import {GithubContext} from "./GithubContext.jsx";

const GithubUsers = () => {
  const {
    users,
    followers,
    activeUserId,
    toggleFollowersHandler,
  } = useContext(GithubContext);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" textAlign="center">
        Github Users
      </Typography>

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        {users.map((user) => (
          <Card key={user.id} sx={{ width: 260 }}>
            <CardContent>
              <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                <Avatar src={user.avatar_url} />
                <Box>
                  <Typography variant="h6">{user.login}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    TYPE: {user.type}
                  </Typography>
                </Box>
              </Box>

              {activeUserId === user.id && (
                <List dense sx={{ mt: 2 }}>
                  {followers.map((follower) => (
                    <ListItem key={follower.id}>
                      <ListItemText primary={follower.login} />
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>

            <CardActions>
              <Button
                fullWidth
                variant="contained"
                onClick={() => toggleFollowersHandler(user)}
              >
                {activeUserId === user.id
                  ? "Hide Followers"
                  : "Show Followers"}
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default GithubUsers;
