> **This is an example post.** It shows how articles are displayed on this site. Replace it with your own writing, or delete `src/content/blog/example-minimal-rag-pipeline.md` and its entry in `src/data/blog.ts`.

Retrieval-Augmented Generation (RAG) grounds a language model's answer in documents you control. A minimal pipeline has four stages.

## 1. Split documents into chunks

Long documents are divided into overlapping passages so that each one fits comfortably in the model's context and carries a single idea.

```python
def chunk(text: str, size: int = 800, overlap: int = 120) -> list[str]:
    chunks, start = [], 0
    while start < len(text):
        chunks.append(text[start:start + size])
        start += size - overlap
    return chunks
```

## 2. Embed and index

Each chunk is turned into a vector with an embedding model and stored in a vector database.

```python
import chromadb

client = chromadb.Client()
collection = client.create_collection("guidelines")
collection.add(documents=chunks, ids=[f"c{i}" for i in range(len(chunks))])
```

## 3. Retrieve

At question time, the question is embedded the same way and the nearest chunks are returned.

## 4. Generate

The retrieved passages are placed in the prompt, and the model is instructed to answer only from them.

## What to tune

| Parameter        | Typical range   | Effect                                   |
| ---------------- | --------------- | ---------------------------------------- |
| Chunk size       | 300–1,200 chars | Precision vs. context per passage        |
| Overlap          | 10–20 %         | Fewer ideas split across chunk borders   |
| Top-k            | 3–10            | Recall vs. noise in the prompt           |
| Embedding model  | —               | Quality of semantic matching             |

Measuring each change against a fixed set of questions is what turns a demo into a reliable system.
