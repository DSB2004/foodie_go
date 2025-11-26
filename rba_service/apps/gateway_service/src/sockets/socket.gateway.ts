import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable } from '@nestjs/common';
import { redis } from 'src/lib/redis';

@Injectable()
@WebSocketGateway({
  cors: { origin: '*' },
})
export class SocketGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  async handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string;

    console.log('incoming connection');
    if (!userId) {
      console.log('❌ Connection rejected: Missing userId');
      client.disconnect();
      return;
    }

    const socketId = client.id;

    // 🔥 Disconnect previous connection for same user if exists
    const existingSocketId = await redis.get(`user:${userId}`);
    if (existingSocketId && existingSocketId !== socketId) {
      console.log(
        `⚠ User ${userId} already active. Disconnecting old socket ${existingSocketId}.`,
      );

      const oldSocket = this.server.sockets.sockets.get(existingSocketId);
      if (oldSocket) {
        oldSocket.disconnect(true);
      }

      await redis.del(`socket:${existingSocketId}`);
    }

    // 🔄 Register new socket
    await redis.set(`user:${userId}`, socketId);
    await redis.set(`socket:${socketId}`, userId);

    console.log(`🟢 User ${userId} connected → Socket ${socketId}`);
  }

  async handleDisconnect(client: Socket) {
    const socketId = client.id;

    const userId = await redis.get(`socket:${socketId}`);

    if (userId) {
      await redis.del(`user:${userId}`);
      await redis.del(`socket:${socketId}`);

      console.log(`🔴 User ${userId} disconnected → Socket ${socketId}`);
    } else {
      console.log(`🔴 Socket ${socketId} disconnected (no user mapping)`);
    }
  }

  async emitToUser(userId: string, event: string, data: any) {
    const socketId = await redis.get(`user:${userId}`);

    if (!socketId) {
      console.log(`⚠️ No active socket found for user: ${userId}`);
      return;
    }

    this.server.to(socketId).emit(event, data);

    console.log(
      `📩 Sent event "${event}" to User ${userId} → Socket ${socketId}`,
    );
  }
}
