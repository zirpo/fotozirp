import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getNotes } from '../lib/notes';

export async function GET(context) {
	// Current Field Notes only: getNotes() excludes the Archive; the draft filter is explicit so drafts never reach the feed.
	const notes = (await getNotes()).filter((note) => !note.data.draft);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: notes.map((note) => ({
			title: note.data.title,
			pubDate: note.data.date,
			link: `/notes/${note.id}/`,
		})),
	});
}
