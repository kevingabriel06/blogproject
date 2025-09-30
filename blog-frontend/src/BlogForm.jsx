import { useState } from "react";
import axios from "axios";

function BlogForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFiles([...files, ...e.target.files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      files.forEach((file, i) => {
        formData.append(`files[${i}]`, file);
      });

      await axios.post("http://127.0.0.1:8000/api/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("Post created successfully!");
      setTitle("");
      setContent("");
      setFiles([]);
    } catch (error) {
      setMessage("Error creating post.");
      console.error(error);
    }
  };

  return (
    <div className="newpst-input">
      <h2>Create Blog Post</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <textarea
          rows="2"
          placeholder="Write something..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        ></textarea>
        <div className="attachments">
          <ul>
            <li>
              <i className="fa fa-music"></i>
              <label className="fileContainer">
                <input type="file" onChange={handleFileChange} />
              </label>
            </li>
            <li>
              <i className="fa fa-image"></i>
              <label className="fileContainer">
                <input type="file" onChange={handleFileChange} />
              </label>
            </li>
            <li>
              <i className="fa fa-video-camera"></i>
              <label className="fileContainer">
                <input type="file" onChange={handleFileChange} />
              </label>
            </li>
            <li>
              <i className="fa fa-camera"></i>
              <label className="fileContainer">
                <input type="file" onChange={handleFileChange} />
              </label>
            </li>
            <li>
              <button type="submit">Post</button>
            </li>
          </ul>
        </div>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default BlogForm;
