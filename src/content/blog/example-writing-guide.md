> **This is an example post.** It doubles as a quick reference. Delete it when you no longer need it.

## Publishing in two steps

1. Create a Markdown file in `src/content/blog/`, for example `my-first-post.md`.
2. Add an entry to `src/data/blog.ts` with `slug: 'my-first-post'`, a title, description, date, category and tags.

Commit and push — GitHub Actions rebuilds and publishes the site.

## Supported formatting

- **Bold**, *italic*, `inline code` and [links](https://saman-barakat.github.io/)
- Headings (`##`, `###`) — they also get anchor links
- Tables, task lists and ~~strikethrough~~ (GitHub-flavoured Markdown)
- Images: put files in `public/images/blog/` and write `![Alt text](/images/blog/file.png)`
- Code blocks with syntax highlighting:

```ts
export function readingTime(text: string): number {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}
```

- [x] Write the post
- [ ] Publish it

> Blockquotes are styled too — useful for key takeaways.
