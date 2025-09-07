import { useLoaderData } from "react-router-dom";
import Post from "./Post";
import classes from "./PostList.module.css";

const PostList = () => {
  const posts = useLoaderData();
  return (
    <>

      {/* {  (
        <div className={classes.loading}>
          <div className={classes.spinner}></div>
          <div className={classes["loading-text"]}>Loading...</div>
        </div>
      )} */}
      {  posts.length === 0 && (
        <p className={classes.noPosts}>No posts yet!</p>
      )}
      <ul className={classes.posts}>
        {
          posts.length > 0 &&
          posts.map((post) => (
            <Post key={post.id} id={post.id} author={post.author} body={post.body} />
          ))}
      </ul>
    </>
  );
};
export default PostList;
