import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extended with role-based access control for Arquiteto, Fornecedor, and Cliente.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["arquiteto", "fornecedor", "cliente"]).default("cliente").notNull(),
  phone: varchar("phone", { length: 20 }),
  avatar: text("avatar"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Fornecedores (suppliers/service providers) with geolocation
 */
export const fornecedores = mysqlTable("fornecedores", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(), // References users table
  nomeEmpresa: varchar("nomeEmpresa", { length: 255 }).notNull(),
  tipoServico: mysqlEnum("tipoServico", [
    "vidracaria",
    "metalurgica",
    "marcenaria",
    "moveis",
    "persianas",
    "piso_vinilico",
    "iluminacao",
    "outros"
  ]).notNull(),
  endereco: text("endereco"),
  latitude: decimal("latitude", { precision: 10, scale: 8 }),
  longitude: decimal("longitude", { precision: 11, scale: 8 }),
  telefone: varchar("telefone", { length: 20 }),
  whatsapp: varchar("whatsapp", { length: 20 }),
  descricao: text("descricao"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Fornecedor = typeof fornecedores.$inferSelect;
export type InsertFornecedor = typeof fornecedores.$inferInsert;

/**
 * Obras (construction projects)
 */
export const obras = mysqlTable("obras", {
  id: int("id").autoincrement().primaryKey(),
  arquitetoId: int("arquitetoId").notNull(), // References users table (arquiteto)
  nome: varchar("nome", { length: 255 }).notNull(),
  descricao: text("descricao"),
  endereco: text("endereco"),
  imagemCapa: text("imagemCapa"), // Cover image URL from S3
  progresso: int("progresso").default(0).notNull(), // 0-100%
  status: mysqlEnum("status", ["planejamento", "em_andamento", "pausada", "concluida"]).default("planejamento").notNull(),
  observacoes: text("observacoes"),
  dataInicio: timestamp("dataInicio"),
  dataPrevisaoTermino: timestamp("dataPrevisaoTermino"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Obra = typeof obras.$inferSelect;
export type InsertObra = typeof obras.$inferInsert;

/**
 * Relationship between obras and clientes
 */
export const obraClientes = mysqlTable("obraClientes", {
  id: int("id").autoincrement().primaryKey(),
  obraId: int("obraId").notNull(),
  clienteId: int("clienteId").notNull(), // References users table (cliente)
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ObraCliente = typeof obraClientes.$inferSelect;
export type InsertObraCliente = typeof obraClientes.$inferInsert;

/**
 * Relationship between obras and fornecedores
 */
export const obraFornecedores = mysqlTable("obraFornecedores", {
  id: int("id").autoincrement().primaryKey(),
  obraId: int("obraId").notNull(),
  fornecedorId: int("fornecedorId").notNull(), // References fornecedores table
  funcao: varchar("funcao", { length: 255 }), // Role in this specific obra
  status: mysqlEnum("status", ["aguardando", "em_andamento", "concluido", "cancelado"]).default("aguardando").notNull(),
  observacoes: text("observacoes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ObraFornecedor = typeof obraFornecedores.$inferSelect;
export type InsertObraFornecedor = typeof obraFornecedores.$inferInsert;

/**
 * Arquivos (files) uploaded to S3 with versioning
 */
export const arquivos = mysqlTable("arquivos", {
  id: int("id").autoincrement().primaryKey(),
  obraId: int("obraId").notNull(),
  uploadedBy: int("uploadedBy").notNull(), // References users table
  nome: varchar("nome", { length: 255 }).notNull(),
  tipo: mysqlEnum("tipo", ["planta", "render", "pdf", "foto", "outros"]).notNull(),
  fileKey: varchar("fileKey", { length: 512 }).notNull(), // S3 key
  url: text("url").notNull(), // S3 URL
  mimeType: varchar("mimeType", { length: 100 }),
  tamanho: int("tamanho"), // File size in bytes
  versao: int("versao").default(1).notNull(),
  arquivoPaiId: int("arquivoPaiId"), // References parent file for versioning
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Arquivo = typeof arquivos.$inferSelect;
export type InsertArquivo = typeof arquivos.$inferInsert;

/**
 * Chat messages per obra
 */
export const mensagens = mysqlTable("mensagens", {
  id: int("id").autoincrement().primaryKey(),
  obraId: int("obraId").notNull(),
  userId: int("userId").notNull(), // References users table
  conteudo: text("conteudo").notNull(),
  tipo: mysqlEnum("tipo", ["texto", "arquivo", "sistema"]).default("texto").notNull(),
  arquivoUrl: text("arquivoUrl"), // Optional file attachment
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Mensagem = typeof mensagens.$inferSelect;
export type InsertMensagem = typeof mensagens.$inferInsert;

/**
 * Agenda events
 */
export const eventos = mysqlTable("eventos", {
  id: int("id").autoincrement().primaryKey(),
  arquitetoId: int("arquitetoId").notNull(), // References users table
  obraId: int("obraId"), // Optional: related to specific obra
  titulo: varchar("titulo", { length: 255 }).notNull(),
  descricao: text("descricao"),
  tipo: mysqlEnum("tipo", ["reuniao", "visita", "entrega", "outros"]).default("outros").notNull(),
  dataInicio: timestamp("dataInicio").notNull(),
  dataFim: timestamp("dataFim"),
  localizacao: text("localizacao"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Evento = typeof eventos.$inferSelect;
export type InsertEvento = typeof eventos.$inferInsert;

/**
 * Notifications
 */
export const notificacoes = mysqlTable("notificacoes", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userid").notNull(), // References users table
  tipo: mysqlEnum("tipo", ["obra_atualizada", "nova_mensagem", "fornecedor_status", "evento_proximo", "outros"]).notNull(),
  titulo: varchar("titulo", { length: 255 }).notNull(),
  conteudo: text("conteudo"),
  obraId: int("obraId"), // Optional: related obra
  lida: boolean("lida").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Notificacao = typeof notificacoes.$inferSelect;
export type InsertNotificacao = typeof notificacoes.$inferInsert;

/**
 * Etapas (stages) of obra
 */
export const etapas = mysqlTable("etapas", {
  id: int("id").autoincrement().primaryKey(),
  obraId: int("obraId").notNull(),
  nome: varchar("nome", { length: 255 }).notNull(),
  descricao: text("descricao"),
  ordem: int("ordem").notNull(), // Order of execution
  concluida: boolean("concluida").default(false).notNull(),
  dataConclusao: timestamp("dataConclusao"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Etapa = typeof etapas.$inferSelect;
export type InsertEtapa = typeof etapas.$inferInsert;
