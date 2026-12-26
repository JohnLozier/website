import { For, createEffect, createResource, createSignal, lazy, onCleanup } from "solid-js";

import GetComments from "../../../../api/getComments";
import Loading from "../../../assets/svgs/loading.svg";
import RealTimeComments from "../../../../api/realtimeComments";
import { useLocation } from "@solidjs/router";
import { wait } from "../../../lib/utils";

const Comment = lazy(() => import("./comment"));

const LoadComments = () => {

	const location = useLocation();
	const post = () => location.pathname.match(/[^/]*$/)![0];
	const [ comments, { mutate } ] = createResource(post, GetComments);
	const [ hidden, setHidden ] = createSignal(false)

	createEffect(() => {
		const subscription = RealTimeComments(post(), mutate).catch(console.error);
		onCleanup(() => {
			subscription.then(unsubscribe => unsubscribe?.()).catch(console.error);
		});
	});

	createEffect(() =>
		comments() ? wait(() => setHidden(true), "0.5s") : null
	);

	return <>
		<div class={ `${ comments() ? "!opacity-0" : "" } ${ hidden() ? "hidden" : "" } animate-appear transition-opacity duration-500` }>
			<Loading />
		</div>
		<For each={ comments() }>
			{ ({ name, content, created, admin }, index) =>
				<Comment name={ name } content={ content } created={ created } admin={ admin } index={ index() } />
			}
		</For>
	</>
};

export default LoadComments;