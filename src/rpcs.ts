import { Rpc, RpcGroup } from "@effect/rpc";

export class FooRpc extends RpcGroup.make(
  // Request to retrieve a list of users
  Rpc.make("Bar", {})
) {}
