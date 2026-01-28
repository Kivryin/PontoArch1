import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import type { User } from "../drizzle/schema";

// Mock user contexts
const createMockContext = (user: User): TrpcContext => ({
  user,
  req: {
    protocol: "https",
    headers: {},
  } as TrpcContext["req"],
  res: {
    clearCookie: () => {},
  } as TrpcContext["res"],
});

const mockArquiteto: User = {
  id: 1,
  openId: "arquiteto-1",
  name: "Arquiteto Teste",
  email: "arquiteto@test.com",
  loginMethod: "manus",
  role: "arquiteto",
  phone: "11999999999",
  avatar: null,
  createdAt: new Date(),
  updatedAt: new Date(),
  lastSignedIn: new Date(),
};

describe("Bug Fixes", () => {
  describe("Obra Access", () => {
    it("should allow arquiteto to access their own obra", async () => {
      const ctx = createMockContext(mockArquiteto);
      const caller = appRouter.createCaller(ctx);

      // Create a test obra
      const obra = await caller.obras.create({
        nome: "Obra para Teste de Acesso",
        descricao: "Testando acesso a obra",
        endereco: "Rua Teste, 123",
      });

      expect(obra).toBeDefined();
      expect(obra.id).toBeDefined();

      // Try to access the obra
      const obraAcessada = await caller.obras.getById({ id: obra.id });
      expect(obraAcessada).toBeDefined();
      expect(obraAcessada.nome).toBe("Obra para Teste de Acesso");
    });

    it("should allow arquiteto to delete their obra", async () => {
      const ctx = createMockContext(mockArquiteto);
      const caller = appRouter.createCaller(ctx);

      // Create a test obra
      const obra = await caller.obras.create({
        nome: "Obra para Deletar",
        descricao: "Testando exclusão",
      });

      expect(obra.id).toBeDefined();

      // Delete the obra
      const result = await caller.obras.delete({ id: obra.id });
      expect(result.success).toBe(true);

      // Try to access the deleted obra - should fail
      try {
        await caller.obras.getById({ id: obra.id });
        expect.fail("Should have thrown an error");
      } catch (error) {
        // Expected to fail
        expect(error).toBeDefined();
      }
    });
  });

  describe("Evento Creation", () => {
    it("should create evento and retrieve it", async () => {
      const ctx = createMockContext(mockArquiteto);
      const caller = appRouter.createCaller(ctx);

      // Create a test obra first
      const obra = await caller.obras.create({
        nome: "Obra com Evento",
        descricao: "Testando evento",
      });

      // Create an evento
      const evento = await caller.eventos.create({
        titulo: "Reunião de Planejamento",
        descricao: "Discussão do projeto",
        tipo: "reuniao",
        dataInicio: new Date("2026-02-01T10:00:00"),
        dataFim: new Date("2026-02-01T11:00:00"),
        localizacao: "Escritório",
        obraId: obra.id,
      });

      expect(evento).toBeDefined();
      expect(evento.id).toBeDefined();
      expect(evento.titulo).toBe("Reunião de Planejamento");

      // Retrieve eventos for the date range
      const eventos = await caller.eventos.list({
        startDate: new Date("2026-01-01"),
        endDate: new Date("2026-03-01"),
      });

      expect(eventos).toBeDefined();
      expect(eventos.length).toBeGreaterThan(0);

      // Find our created evento
      const encontrado = eventos.find((e) => e.id === evento.id);
      expect(encontrado).toBeDefined();
      expect(encontrado?.titulo).toBe("Reunião de Planejamento");
    });

    it("should handle evento with enum 'outros' correctly", async () => {
      const ctx = createMockContext(mockArquiteto);
      const caller = appRouter.createCaller(ctx);

      // Create an evento with tipo 'outros'
      const evento = await caller.eventos.create({
        titulo: "Evento Especial",
        tipo: "outros",
        dataInicio: new Date("2026-02-15T14:00:00"),
      });

      expect(evento).toBeDefined();
      expect(evento.tipo).toBe("outros");
    });
  });
});
