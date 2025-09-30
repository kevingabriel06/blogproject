import { useEffect, useState } from "react";
import axios from "axios";

function BlogList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <>
          {posts.map((post) => (
            <div key={post.id} className="central-meta item">
              <div className="user-post">
                <div className="friend-info">
                  <figure>
                    {/* optional avatar */}
                    {/* <img src={post.avatar || "images/resources/default-avatar.png"} alt={post.author} /> */}
                  </figure>
                  <div className="friend-name">
                    <ins><a href="#">{post.author || "Unknown Author"}</a></ins>
                    <span>published: {post.date || "No Date"}</span>
                  </div>
                  <div className="post-meta">
                    <div className="we-video-info">
                      <ul>
                        <li>
                          <span className="views" data-toggle="tooltip" title="views">
                            <i className="fa fa-eye"></i>
                            <ins>1.2k</ins>
                          </span>
                        </li>
                        <li>
                          <span className="comment" data-toggle="tooltip" title="Comments">
                            <i className="fa fa-comments-o"></i>
                            <ins>52</ins>
                          </span>
                        </li>
                        <li>
                          <span className="like" data-toggle="tooltip" title="like">
                            <i className="ti-heart"></i>
                            <ins>2.2k</ins>
                          </span>
                        </li>
                        <li>
                          <span className="dislike" data-toggle="tooltip" title="dislike">
                            <i className="ti-heart-broken"></i>
                            <ins>200</ins>
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div className="description">
                      <h3>{post.title}</h3>
                      <p>{post.content}</p>
                    </div>
                  </div>
                </div>

                <div className="coment-area">
                  {/* comments section here */}
                </div>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default BlogList;
