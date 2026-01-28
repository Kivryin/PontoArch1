import { eq, and, desc, asc, sql, or } from "drizzle-orm";
import { getDb } from "./db";
import {
  obras,
  fornecedores,
  obraFornecedores,
  obraClientes,
  arquivos,
  mensagens,
  eventos,
  notificacoes,
  etapas,
  users,
  InsertObra,
  InsertFornecedor,
  InsertObraFornecedor,
  InsertObraCliente,
  InsertArquivo,
  InsertMensagem,
  InsertEvento,
  InsertNotificacao,
  InsertEtapa,
} from "../drizzle/schema";

// ============ OBRAS ============

export async function createObra(data: InsertObra) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(obras).values(data);
  // Get the last inserted obra
  const result = await db.select().from(obras).where(eq(obras.arquitetoId, data.arquitetoId)).orderBy(desc(obras.id)).limit(1);
  return result[0];
}

export async function getObrasByArquiteto(arquitetoId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(obras).where(eq(obras.arquitetoId, arquitetoId)).orderBy(desc(obras.updatedAt));
}

export async function getObraById(obraId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(obras).where(eq(obras.id, obraId)).limit(1);
  return result[0];
}

export async function updateObra(obraId: number, data: Partial<InsertObra>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(obras).set(data).where(eq(obras.id, obraId));
}

export async function deleteObra(obraId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Delete related records first
  await db.delete(obraClientes).where(eq(obraClientes.obraId, obraId));
  await db.delete(obraFornecedores).where(eq(obraFornecedores.obraId, obraId));
  await db.delete(etapas).where(eq(etapas.obraId, obraId));
  await db.delete(arquivos).where(eq(arquivos.obraId, obraId));
  await db.delete(mensagens).where(eq(mensagens.obraId, obraId));
  await db.delete(eventos).where(eq(eventos.obraId, obraId));
  
  // Delete the obra itself
  await db.delete(obras).where(eq(obras.id, obraId));
}

export async function getObrasByCliente(clienteId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const result = await db
    .select({ obra: obras })
    .from(obraClientes)
    .innerJoin(obras, eq(obraClientes.obraId, obras.id))
    .where(eq(obraClientes.clienteId, clienteId))
    .orderBy(desc(obras.updatedAt));
  
  return result.map(r => r.obra);
}

export async function getObrasByFornecedor(fornecedorId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const result = await db
    .select({ obra: obras, obraFornecedor: obraFornecedores })
    .from(obraFornecedores)
    .innerJoin(obras, eq(obraFornecedores.obraId, obras.id))
    .where(eq(obraFornecedores.fornecedorId, fornecedorId))
    .orderBy(desc(obras.updatedAt));
  
  return result.map(r => ({ ...r.obra, fornecedorStatus: r.obraFornecedor.status }));
}

// ============ FORNECEDORES ============

export async function createFornecedor(data: InsertFornecedor) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(fornecedores).values(data);
  return result;
}

export async function deleteFornecedor(fornecedorId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(fornecedores).where(eq(fornecedores.id, fornecedorId));
  return { success: true };
}

export async function getFornecedorByUserId(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(fornecedores).where(eq(fornecedores.userId, userId)).limit(1);
  return result[0];
}

export async function getAllFornecedores() {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(fornecedores).orderBy(asc(fornecedores.nomeEmpresa));
}

export async function getFornecedoresByTipo(tipo: string) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(fornecedores).where(eq(fornecedores.tipoServico, tipo as any));
}

export async function searchFornecedores(searchTerm: string) {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(fornecedores)
    .where(
      or(
        sql`${fornecedores.nomeEmpresa} LIKE ${`%${searchTerm}%`}`,
        sql`${fornecedores.descricao} LIKE ${`%${searchTerm}%`}`
      )
    );
}

// ============ OBRA-FORNECEDOR ============

export async function addFornecedorToObra(data: InsertObraFornecedor) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(obraFornecedores).values(data);
}

export async function getFornecedoresByObra(obraId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const result = await db
    .select({
      fornecedor: fornecedores,
      obraFornecedor: obraFornecedores,
    })
    .from(obraFornecedores)
    .innerJoin(fornecedores, eq(obraFornecedores.fornecedorId, fornecedores.id))
    .where(eq(obraFornecedores.obraId, obraId));
  
  return result.map(r => ({
    ...r.fornecedor,
    funcao: r.obraFornecedor.funcao,
    status: r.obraFornecedor.status,
    observacoes: r.obraFornecedor.observacoes,
  }));
}

export async function updateObraFornecedorStatus(obraId: number, fornecedorId: number, status: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db
    .update(obraFornecedores)
    .set({ status: status as any })
    .where(and(eq(obraFornecedores.obraId, obraId), eq(obraFornecedores.fornecedorId, fornecedorId)));
}

// ============ OBRA-CLIENTE ============

export async function addClienteToObra(data: InsertObraCliente) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(obraClientes).values(data);
}

export async function getClientesByObra(obraId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const result = await db
    .select({ user: users })
    .from(obraClientes)
    .innerJoin(users, eq(obraClientes.clienteId, users.id))
    .where(eq(obraClientes.obraId, obraId));
  
  return result.map(r => r.user);
}

// ============ ARQUIVOS ============

export async function createArquivo(data: InsertArquivo) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(arquivos).values(data);
  return result;
}

export async function getArquivosByObra(obraId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(arquivos).where(eq(arquivos.obraId, obraId)).orderBy(desc(arquivos.createdAt));
}

export async function getArquivosByTipo(obraId: number, tipo: string) {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(arquivos)
    .where(and(eq(arquivos.obraId, obraId), eq(arquivos.tipo, tipo as any)))
    .orderBy(desc(arquivos.createdAt));
}

// ============ MENSAGENS ============

export async function createMensagem(data: InsertMensagem) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(mensagens).values(data);
  return result;
}

export async function getMensagensByObra(obraId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const result = await db
    .select({
      mensagem: mensagens,
      user: users,
    })
    .from(mensagens)
    .innerJoin(users, eq(mensagens.userId, users.id))
    .where(eq(mensagens.obraId, obraId))
    .orderBy(asc(mensagens.createdAt));
  
  return result.map(r => ({
    ...r.mensagem,
    userName: r.user.name,
    userAvatar: r.user.avatar,
    userRole: r.user.role,
  }));
}

// ============ EVENTOS ============

export async function createEvento(data: InsertEvento) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(eventos).values(data);
  // Get the last inserted evento
  const result = await db.select().from(eventos).where(eq(eventos.arquitetoId, data.arquitetoId)).orderBy(desc(eventos.id)).limit(1);
  return result[0];
}

export async function getEventosByArquiteto(arquitetoId: number, startDate?: Date, endDate?: Date) {
  const db = await getDb();
  if (!db) return [];
  
  if (startDate && endDate) {
    return await db
      .select()
      .from(eventos)
      .where(
        and(
          eq(eventos.arquitetoId, arquitetoId),
          sql`${eventos.dataInicio} >= ${startDate}`,
          sql`${eventos.dataInicio} <= ${endDate}`
        )
      )
      .orderBy(asc(eventos.dataInicio));
  }
  
  return await db
    .select()
    .from(eventos)
    .where(eq(eventos.arquitetoId, arquitetoId))
    .orderBy(asc(eventos.dataInicio));
}

export async function updateEvento(eventoId: number, data: Partial<InsertEvento>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(eventos).set(data).where(eq(eventos.id, eventoId));
}

export async function deleteEvento(eventoId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(eventos).where(eq(eventos.id, eventoId));
}

// ============ NOTIFICAÇÕES ============

export async function createNotificacao(data: InsertNotificacao) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(notificacoes).values(data);
  return result;
}

export async function getNotificacoesByUser(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(notificacoes)
    .where(eq(notificacoes.userId, userId))
    .orderBy(desc(notificacoes.createdAt))
    .limit(limit);
}

export async function markNotificacaoAsRead(notificacaoId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(notificacoes).set({ lida: true }).where(eq(notificacoes.id, notificacaoId));
}

export async function getUnreadNotificationsCount(userId: number) {
  const db = await getDb();
  if (!db) return 0;
  
  try {
    const result = await db
      .select({ count: sql<number>`count(*)` })
      .from(notificacoes)
      .where(and(eq(notificacoes.userId, userId), eq(notificacoes.lida, false)));
    
    return result[0]?.count || 0;
  } catch (error) {
    console.error("Error getting unread notifications:", error);
    return 0;
  }
}

// ============ ETAPAS ============

export async function createEtapa(data: InsertEtapa) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(etapas).values(data);
  return result;
}

export async function getEtapasByObra(obraId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(etapas).where(eq(etapas.obraId, obraId)).orderBy(asc(etapas.ordem));
}

export async function getEtapaById(etapaId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(etapas).where(eq(etapas.id, etapaId)).limit(1);
  return result[0];
}

export async function updateEtapa(etapaId: number, data: Partial<InsertEtapa>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(etapas).set(data).where(eq(etapas.id, etapaId));
}

export async function toggleEtapaConcluida(etapaId: number, concluida: boolean) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const data: any = { concluida };
  if (concluida) {
    data.dataConclusao = new Date();
  } else {
    data.dataConclusao = null;
  }
  
  await db.update(etapas).set(data).where(eq(etapas.id, etapaId));
}

// ============ VERIFICAÇÕES DE ACESSO ============

export async function canUserAccessObra(userId: number, obraId: number, userRole: string): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  
  // Arquiteto pode acessar suas próprias obras
  if (userRole === 'arquiteto') {
    const obra = await db.select().from(obras).where(and(eq(obras.id, obraId), eq(obras.arquitetoId, userId))).limit(1);
    return obra.length > 0;
  }
  
  // Cliente pode acessar obras vinculadas
  if (userRole === 'cliente') {
    const vinculo = await db
      .select()
      .from(obraClientes)
      .where(and(eq(obraClientes.obraId, obraId), eq(obraClientes.clienteId, userId)))
      .limit(1);
    return vinculo.length > 0;
  }
  
  // Fornecedor pode acessar obras em que está envolvido
  if (userRole === 'fornecedor') {
    const fornecedor = await getFornecedorByUserId(userId);
    if (!fornecedor) return false;
    
    const vinculo = await db
      .select()
      .from(obraFornecedores)
      .where(and(eq(obraFornecedores.obraId, obraId), eq(obraFornecedores.fornecedorId, fornecedor.id)))
      .limit(1);
    return vinculo.length > 0;
  }
  
  return false;
}
