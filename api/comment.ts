import { comments } from "./pocketBase";

const Comment = (post: string, name: string, content: string) =>
	comments.create({ post, name, content });

export default Comment;