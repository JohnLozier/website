import type Comments from "./types/comments";
import type { Setter } from "solid-js";
import { comments } from "./pocketBase";

const RealTimeComments = (post: string, mutate: Setter<Comments[] | undefined>) =>
	comments.subscribe("*", ({ action, record }) => {
		if (record.post !== post) return;

		mutate(current => {
			if (!current) return current;
			switch (action) {
				case "create":
					return [record, ...current.filter(({ id }) => id !== record.id)];
				case "delete":
					return current.filter(({ id }) => id !== record.id);
				case "update":
					return current.map(node => node.id === record.id ? record : node);
				default:
					return current;
			}
		});
	});

export default RealTimeComments