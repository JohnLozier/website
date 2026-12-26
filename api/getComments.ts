import pocketBase, { comments } from "./pocketBase";

const GetComments = async (post: string) =>
	(await comments.getList(1, 50, {
		sort: "-created",
		filter: pocketBase.filter("post = {:post}", { post })
	})).items;

export default GetComments;