import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import GithubUsers from "./GithubUsers";
import GithubuserTable from "./GithubuserTable"

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/github-users" element={<GithubUsers />} />
      <Route path="/github-table" element={<GithubuserTable />} />
    </Routes>
  );
};

export default App;
