# @foodie-go/proto

This repository contains the **shared protobuf (`.proto`) definitions** used across multiple microservices written in TypeScript, Go, and Python.  
It acts as a **single source of truth** for your gRPC contracts, enabling consistent communication between services.

## What’s inside?

- `.proto` files located under the `protos/` directory.
- This package **does not** include generated code — each service generates code on build from these `.proto` files.
- Designed to be published as an npm package (public or private) so all your services can consume the same protobuf definitions.
