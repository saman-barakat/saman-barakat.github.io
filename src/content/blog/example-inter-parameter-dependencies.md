> **This is an example post.** Replace it with your own article, or delete it together with its entry in `src/data/blog.ts`.

Many Web APIs have rules that connect their parameters. A search endpoint might require **either** `query` **or** `category`, or require `minPrice` to be lower than `maxPrice`.

## Why they matter

These rules are usually written in prose documentation. Clients discover them by trial and error, and test generators produce invalid requests that waste time.

## Describing them precisely

A small language makes the rules explicit:

```text
Or(query, category);
minPrice <= maxPrice;
IF sort THEN query;
```

Once dependencies are machine-readable, tools can check that they are consistent, validate requests automatically, and generate the validation code for you.

## Further reading

See the [Publications](/publications) page for the research behind this topic.
