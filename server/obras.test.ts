import { describe, expect, it, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createMockContext(user: AuthenticatedUser): TrpcContext {
  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

function createArquitetoUser(): AuthenticatedUser {
  return {
    id: 1,
    openId: "arquiteto-test",
    email: "arquiteto@test.com",
    name: "Arquiteto Teste",
    loginMethod: "manus",
    role: "arquiteto",
    phone: null,
    avatar: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };
}

function createClienteUser(): AuthenticatedUser {
  return {
    id: 2,
    openId: "cliente-test",
    email: "cliente@test.com",
    name: "Cliente Teste",
    loginMethod: "manus",
    role: "cliente",
    phone: null,
    avatar: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };
}

function createFornecedorUser(): AuthenticatedUser {
  return {
    id: 3,
    openId: "fornecedor-test",
    email: "fornecedor@test.com",
    name: "Fornecedor Teste",
    loginMethod: "manus",
    role: "fornecedor",
    phone: null,
    avatar: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };
}

describe("obras router", () => {
  it("should allow arquiteto to list their obras", async () => {
    const ctx = createMockContext(createArquitetoUser());
    const caller = appRouter.createCaller(ctx);

    const obras = await caller.obras.list();
    expect(Array.isArray(obras)).toBe(true);
  });

  it("should allow cliente to list their obras", async () => {
    const ctx = createMockContext(createClienteUser());
    const caller = appRouter.createCaller(ctx);

    const obras = await caller.obras.list();
    expect(Array.isArray(obras)).toBe(true);
  });

  it("should allow fornecedor to list their obras", async () => {
    const ctx = createMockContext(createFornecedorUser());
    const caller = appRouter.createCaller(ctx);

    const obras = await caller.obras.list();
    expect(Array.isArray(obras)).toBe(true);
  });

  it("should allow arquiteto to create obra", async () => {
    const ctx = createMockContext(createArquitetoUser());
    const caller = appRouter.createCaller(ctx);

    const result = await caller.obras.create({
      nome: "Obra Teste",
      descricao: "Descrição da obra teste",
      endereco: "Rua Teste, 123",
    });

    expect(result).toBeDefined();
  });

  it("should not allow cliente to create obra", async () => {
    const ctx = createMockContext(createClienteUser());
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.obras.create({
        nome: "Obra Teste",
        descricao: "Descrição da obra teste",
      })
    ).rejects.toThrow();
  });

  it("should not allow fornecedor to create obra", async () => {
    const ctx = createMockContext(createFornecedorUser());
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.obras.create({
        nome: "Obra Teste",
        descricao: "Descrição da obra teste",
      })
    ).rejects.toThrow();
  });
});

describe("fornecedores router", () => {
  it("should allow anyone to list fornecedores", async () => {
    const ctx = createMockContext(createArquitetoUser());
    const caller = appRouter.createCaller(ctx);

    const fornecedores = await caller.fornecedores.list();
    expect(Array.isArray(fornecedores)).toBe(true);
  });

  it("should allow authenticated user to create fornecedor", async () => {
    const ctx = createMockContext(createFornecedorUser());
    const caller = appRouter.createCaller(ctx);

    const result = await caller.fornecedores.create({
      nomeEmpresa: "Fornecedor Teste Ltda",
      tipoServico: "marcenaria",
      endereco: "Rua Fornecedor, 456",
      telefone: "(11) 99999-9999",
    });

    expect(result).toBeDefined();
  });

  it("should allow search fornecedores by term", async () => {
    const ctx = createMockContext(createArquitetoUser());
    const caller = appRouter.createCaller(ctx);

    const result = await caller.fornecedores.search({ term: "teste" });
    expect(Array.isArray(result)).toBe(true);
  });

  it("should filter fornecedores by tipo", async () => {
    const ctx = createMockContext(createArquitetoUser());
    const caller = appRouter.createCaller(ctx);

    const result = await caller.fornecedores.getByTipo({ tipo: "marcenaria" });
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("eventos router", () => {
  it("should allow arquiteto to list eventos", async () => {
    const ctx = createMockContext(createArquitetoUser());
    const caller = appRouter.createCaller(ctx);

    const eventos = await caller.eventos.list({});
    expect(Array.isArray(eventos)).toBe(true);
  });

  it("should not allow cliente to list eventos", async () => {
    const ctx = createMockContext(createClienteUser());
    const caller = appRouter.createCaller(ctx);

    await expect(caller.eventos.list({})).rejects.toThrow();
  });

  it("should allow arquiteto to create evento", async () => {
    const ctx = createMockContext(createArquitetoUser());
    const caller = appRouter.createCaller(ctx);

    const result = await caller.eventos.create({
      titulo: "Reunião Teste",
      tipo: "reuniao",
      dataInicio: new Date(),
    });

    expect(result).toBeDefined();
  });
});

describe("notificacoes router", () => {
  it("should allow authenticated user to list notificacoes", async () => {
    const ctx = createMockContext(createArquitetoUser());
    const caller = appRouter.createCaller(ctx);

    const notificacoes = await caller.notificacoes.list();
    expect(Array.isArray(notificacoes)).toBe(true);
  });

  it("should allow authenticated user to get unread count", async () => {
    const ctx = createMockContext(createArquitetoUser());
    const caller = appRouter.createCaller(ctx);

    const count = await caller.notificacoes.unreadCount();
    expect(typeof count).toBe("number");
  });
});
