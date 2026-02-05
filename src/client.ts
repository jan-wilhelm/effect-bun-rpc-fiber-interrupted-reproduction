import { Socket } from "@effect/platform";
import { BunRuntime } from "@effect/platform-bun";
import { RpcClient, RpcSerialization } from "@effect/rpc";
import { Effect, Layer } from "effect";
import { FooRpc } from "./rpcs";

const program = Effect.gen(function* () {
  const client = yield* RpcClient.make(FooRpc);
  yield* client.Bar();
  yield* Effect.log("Called Bar RPC method");
}).pipe(Effect.scoped);

const ProtocolLive = RpcClient.layerProtocolSocket({
  retryTransientErrors: true,
});

const MainLive = Layer.mergeAll(Layer.empty).pipe(
  Layer.provideMerge(ProtocolLive),
  Layer.provide([
    Socket.layerWebSocket(`ws://localhost:3000/rpc`).pipe(
      Layer.provide(Socket.layerWebSocketConstructorGlobal),
    ),
    RpcSerialization.layerJson,
  ]),
);

program.pipe(Effect.provide(MainLive), BunRuntime.runMain);
