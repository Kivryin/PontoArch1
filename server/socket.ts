import { Server as SocketIOServer } from 'socket.io';
import type { Server as HTTPServer } from 'http';
import { getDb } from './db';
import { mensagens } from '../drizzle/schema';

interface ChatMessage {
  id: number;
  obraId: number;
  userId: number;
  userName: string;
  conteudo: string;
  tipo: string;
  arquivoUrl?: string;
  createdAt: Date;
}

export function initializeSocket(httpServer: HTTPServer) {
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: process.env.NODE_ENV === 'production' 
        ? process.env.VITE_APP_TITLE 
        : 'http://localhost:3000',
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  // Track connected users
  const userSockets = new Map<number, Set<string>>();
  const obraRooms = new Map<number, Set<string>>();

  io.on('connection', (socket) => {
    console.log(`[Socket] User connected: ${socket.id}`);

    // User joins a obra chat room
    socket.on('join-obra', (data: { obraId: number; userId: number; userName: string }) => {
      const { obraId, userId, userName } = data;
      const roomName = `obra-${obraId}`;

      socket.join(roomName);

      // Track user
      if (!userSockets.has(userId)) {
        userSockets.set(userId, new Set());
      }
      userSockets.get(userId)!.add(socket.id);

      if (!obraRooms.has(obraId)) {
        obraRooms.set(obraId, new Set());
      }
      obraRooms.get(obraId)!.add(socket.id);

      // Notify others that user joined
      socket.to(roomName).emit('user-joined', {
        userId,
        userName,
        message: `${userName} entrou no chat`,
      });

      console.log(`[Socket] ${userName} joined obra-${obraId}`);
    });

    // Handle new message
    socket.on('send-message', async (data: {
      obraId: number;
      userId: number;
      userName: string;
      conteudo: string;
      tipo: string;
      arquivoUrl?: string;
    }) => {
      const { obraId, userId, userName, conteudo, tipo, arquivoUrl } = data;
      const roomName = `obra-${obraId}`;

      try {
        // Save message to database
        const db = await getDb();
        if (db) {
          const tipoMensagem = (tipo === 'arquivo' || tipo === 'sistema') ? tipo : 'texto';
          await db.insert(mensagens).values({
            obraId: obraId,
            userId: userId,
            conteudo: conteudo,
            tipo: tipoMensagem,
            arquivoUrl: arquivoUrl || undefined,
            createdAt: new Date(),
          });
        }

        // Broadcast to room
        io.to(roomName).emit('new-message', {
          id: Date.now(),
          obraId,
          userId,
          userName,
          conteudo,
          tipo,
          arquivoUrl,
          createdAt: new Date(),
        } as ChatMessage);

        console.log(`[Socket] Message in obra-${obraId} from ${userName}`);
      } catch (error) {
        console.error('[Socket] Error saving message:', error);
        socket.emit('error', { message: 'Erro ao salvar mensagem' });
      }
    });

    // Handle typing indicator
    socket.on('user-typing', (data: { obraId: number; userName: string }) => {
      const { obraId, userName } = data;
      const roomName = `obra-${obraId}`;
      socket.to(roomName).emit('user-typing', { userName });
    });

    // Handle stop typing
    socket.on('user-stop-typing', (data: { obraId: number; userName: string }) => {
      const { obraId, userName } = data;
      const roomName = `obra-${obraId}`;
      socket.to(roomName).emit('user-stop-typing', { userName });
    });

    // User leaves a obra chat room
    socket.on('leave-obra', (data: { obraId: number; userId: number; userName: string }) => {
      const { obraId, userId, userName } = data;
      const roomName = `obra-${obraId}`;

      socket.leave(roomName);

      // Remove user from tracking
      const userSocketSet = userSockets.get(userId);
      if (userSocketSet) {
        userSocketSet.delete(socket.id);
        if (userSocketSet.size === 0) {
          userSockets.delete(userId);
        }
      }

      const obraSocketSet = obraRooms.get(obraId);
      if (obraSocketSet) {
        obraSocketSet.delete(socket.id);
        if (obraSocketSet.size === 0) {
          obraRooms.delete(obraId);
        }
      }

      // Notify others
      socket.to(roomName).emit('user-left', {
        userId,
        userName,
        message: `${userName} saiu do chat`,
      });

      console.log(`[Socket] ${userName} left obra-${obraId}`);
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log(`[Socket] User disconnected: ${socket.id}`);

      // Clean up user tracking
      userSockets.forEach((socketSet, userId) => {
        if (socketSet.has(socket.id)) {
          socketSet.delete(socket.id);
          if (socketSet.size === 0) {
            userSockets.delete(userId);
          }
        }
      });

      // Clean up obra tracking
      obraRooms.forEach((socketSet, obraId) => {
        if (socketSet.has(socket.id)) {
          socketSet.delete(socket.id);
          if (socketSet.size === 0) {
            obraRooms.delete(obraId);
          }
        }
      });
    });

    // Handle errors
    socket.on('error', (error) => {
      console.error('[Socket] Error:', error);
    });
  });

  return io;
}

// Helper function to emit messages to a specific obra
export async function emitToObra(
  io: SocketIOServer,
  obraId: number,
  event: string,
  data: any
) {
  io.to(`obra-${obraId}`).emit(event, data);
}

// Helper function to get connected users in an obra
export function getObraUsers(obraId: number, obraRooms: Map<number, Set<string>>) {
  return obraRooms.get(obraId)?.size || 0;
}
