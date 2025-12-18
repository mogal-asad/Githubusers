import { createContext, useEffect, useState } from "react";

export const GithubContext = createContext();

export const GithubProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [activeUserId, setActiveUserId] = useState(null);

  const toggleFollowersHandler = async (user) => {
    if (activeUserId === user.id) {
      setActiveUserId(null);
      setFollowers([]);
      return;
    }
    const response = await fetch(user.followers_url);
    const data = await response.json();

    setFollowers(data.slice(0, 3));
    setActiveUserId(user.id);
  };

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("https://api.github.com/users");
      const data = await res.json();
      setUsers(data);
    };
    fetchUsers();
  }, []);

  return (
    <GithubContext.Provider
      value={{
        users,
        followers,
        activeUserId,
        toggleFollowersHandler,
      }}
    >
      {children}
    </GithubContext.Provider>
  );
};
