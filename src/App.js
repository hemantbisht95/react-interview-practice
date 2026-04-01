import React, { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import List from "./components/List";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((res) => setData(res));
  }, []);

  const filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const start = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(start, start + itemsPerPage);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  return (
    <div>
      <h2>React Interview Practice</h2>

      <SearchBar search={search} setSearch={setSearch} />
      <List data={paginatedData} />

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default App;