import React, { useContext } from "react";
import {Table} from "@mui/material";
import {TableBody} from "@mui/material";
import {TableCell} from "@mui/material";
import {TableContainer} from "@mui/material";
import {TableHead} from "@mui/material";
import {TableRow} from "@mui/material";
import {Paper} from "@mui/material";
import {Avatar} from "@mui/material";
import {Button} from "@mui/material";
import {Box} from "@mui/material";
import {Typography} from "@mui/material";
import { GithubContext } from "./GithubContext";

const GithubUsersTable = () => {
  const {
    users,
    followers,
    activeUserId,
    toggleFollowersHandler,
  } = useContext(GithubContext);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" textAlign="center" gutterBottom>
        Github Users Table
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Avatar</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Type</TableCell>
              <TableCell align="center">Followers</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((user) => (
              <React.Fragment key={user.id}>
                <TableRow>
                  <TableCell>
                    <Avatar src={user.avatar_url} />
                  </TableCell>
                  <TableCell>{user.login}</TableCell>
                  <TableCell>{user.type}</TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => toggleFollowersHandler(user)}
                    >
                      {activeUserId === user.id
                        ? "Hide"
                        : "Show"}
                    </Button>
                  </TableCell>
                </TableRow>

                {activeUserId === user.id && (
                  <TableRow>
                    <TableCell colSpan={4}>
                      <Box sx={{ display: "flex", gap: 2 }}>
                        {followers.map((f) => (
                          <Box
                            key={f.id}
                            sx={{ display: "flex", alignItems: "center", gap: 1 }}
                          >
                            <Avatar src={f.avatar_url} sx={{ width: 24, height: 24 }} />
                            <Typography variant="body2">
                              {f.login}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default GithubUsersTable;
