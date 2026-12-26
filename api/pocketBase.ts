import PocketBase from "pocketbase";

import type Comments from "./types/comments";

const pocketBase = new PocketBase("https://johnlozier.pockethost.io");

export const comments = pocketBase.collection<Comments>("comments");
export default pocketBase;