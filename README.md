# effect-bun-rpc-fiber-interrupted-reproduction

I've reproduced this on Bun 1.3.5 and Bun 1.3.8.

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run src/server.ts

# Then, in a separate terminal:
bun run src/client.ts
```

You'll see that the server logs something like this:

```
[15:33:37.934] INFO (#3): Listening on http://localhost:3000
[15:33:39.316] INFO (#22) http.span.1=4ms: Received Bar RPC call
[15:33:39.323] INFO (#18) http.span.1=11ms:
  All fibers interrupted without errors.
  http.status: 499
  http.method: GET
  http.url: /rpc
```
