import { HttpLayerRouter } from "@effect/platform";
import { BunHttpServer, BunRuntime } from "@effect/platform-bun";
import { RpcSerialization, RpcServer } from "@effect/rpc";
import { Effect, Layer, Logger, LogLevel } from "effect";
import { FooRpc } from "./rpcs";

export const FooLive = FooRpc.toLayer({
  Bar: Effect.fn(function* () {
    yield* Effect.log(`Received Bar RPC call`);
  }),
});

const RpcRoutes = RpcServer.layerHttpRouter({
  group: FooRpc,
  path: "/rpc",
  protocol: "websocket",
}).pipe(Layer.provide(RpcSerialization.layerJson), Layer.provide(FooLive));

const HttpServerLayer = RpcRoutes.pipe(
  HttpLayerRouter.serve,
  Layer.provide(BunHttpServer.layer({ port: 3000 }))
);

Layer.mergeAll(HttpServerLayer).pipe(
  Layer.launch,
  Logger.withMinimumLogLevel(LogLevel.All),
  BunRuntime.runMain
);
