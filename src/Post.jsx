import './Post.css'
export default function Post ({post}){
    console.log(post);
    return(
        <div className='post'>
           <h3>Title: {post.title}</h3> 
           <p><small>userId:{post.userId} </small></p>
           <p><small>postId: {post.id}</small></p>
        </div>
    )
}