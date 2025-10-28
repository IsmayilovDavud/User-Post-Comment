import { useState } from "react"
import { getAllUsers } from "./services/users"
import { getAllPosts } from "./services/posts"
import { getAllComments } from "./services/comment"

function App() {

  const [users, setUsers] = useState([])
  const [posts, setPosts] = useState([])
  const [comments, setComments] = useState([])

  const getUsers = async() => {
    try {
      const data = await getAllUsers()
      setUsers(data.users)
      setPosts([])
      setComments([])
    } catch (error) {
      console.log(error.message)
    }
  }

  const getPosts = async() => {
    try {
      const data = await getAllPosts()
      setPosts(data.posts)
      setUsers([])
      setComments([])
    } catch (error) {
      console.log(error.message)
    }
  }

  const getComments = async() => {
    try {
      const data = await getAllComments()
      setComments(data.comments)
      setUsers([])
      setPosts([])
    } catch (error) {
      console.log(error.message)
    }
  }


  return (
    <div className="AllSector">
      <div className="ButtonsSector">
        <button onClick={getUsers}>Users</button>
        <button onClick={getPosts}>Posts</button>
        <button onClick={getComments}>Comments</button>
      </div>
      <div className="DataSector">
        {
          users.length? <>
          <div className="UsersData">
          <h2>👤 Users</h2>
          {
            users.map(user => <div className="userCard">
            <img
              src={user.image}
              alt="Emily"
            />
            <div className="userInfo">
              <p><b>Name:</b> {user.firstName} {user.lastName}</p>
              <p><b>Age:</b> {user.age}</p>
              <p><b>Gender:</b> {user.gender}</p>
              <p><b>Email:</b> {user.email}</p>
              <p><b>Phone:</b> {user.phone}</p>
              <p><b>University:</b> {user.university}</p>
              <p><b>Company:</b> {user.company.name}</p>
              <p><b>Role:</b> {user.company.title}</p>
            </div>
          </div>)
          }
        </div>
          </> : null
        }
        {
          posts.length? <>
          <div className="PostsData">
          <h2>📝 Posts</h2>
          {
            posts.map(post => <div className="postCard">
            <h3>{post.title}</h3>
            <p className="body">
              {post.body}
            </p>
            <p><b>Tags:</b> {post.tags.map(tag => <span>{tag}</span>)}</p> 
            <div className="stats">
              <span>👍 Likes: {post.reactions.likes}</span>
              <span>👎 Dislikes: {post.reactions.dislikes}</span>
              <span>👁 Views: {post.views}</span>
            </div>
          </div>)
          }
        </div>
          </> : null
        }
        {
          comments.length? <>
          <div className="CommentsData">
          <h2>💬 Comments</h2>
          {
            comments.map(comment => <div className="commentCard">
            <p>{comment.body}</p>
            <p><b>Post ID:</b> {comment.postId}</p>
            <p><b>Likes:</b> {comment.likes}</p>
            <p><b>User:</b> {comment.user.fullName} (@{comment.user.username})</p>
          </div>)
          }
        </div>
          </> : null
        }
      </div>
    </div>
  )
}

export default App