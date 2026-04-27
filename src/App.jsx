import { useState } from "react";
import { Button } from "./components/button";
import { LinkButton } from "./components/link-button";

const App = () => {
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");

  const [links, setLinks] = useState([]);

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const linkItem = {
      title: title,
      link: link,
    };

    setLinks((prev) => [...prev, linkItem]);

    setLink("");
    setTitle("");
  };

  return (
    <div className="app-container">
      <div className="container">
        {/* Profile Section */}
        <img
          src="https://api.dicebear.com/9.x/avataaars/svg?seed=Felix"
          alt="Profile"
          className="profile-img"
        />
        <h1 className="profile-name">Dev John</h1>

        {links.map((item) => (
          <LinkButton title={item.title} url={item.link} />
        ))}

        {/* Links List */}
        <h1>Add link</h1>

        <form onSubmit={(e) => e.preventDefault()}>
          <input
            className="input-field"
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="input-field"
            type="url"
            placeholder="Enter link"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
          <Button title="Add link" onClick={handleFormSubmit} />
        </form>
      </div>
    </div>
  );
};

export default App;
