import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, arquitetoProcedure, router } from "./_core/trpc";
import * as dbHelpers from "./db-helpers";
import { TRPCError } from "@trpc/server";

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  obras: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const user = ctx.user!;
      
      if (user.role === 'arquiteto') {
        return await dbHelpers.getObrasByArquiteto(user.id);
      } else if (user.role === 'cliente') {
        return await dbHelpers.getObrasByCliente(user.id);
      } else if (user.role === 'fornecedor') {
        return await dbHelpers.getObrasByFornecedor(user.id);
      }
      
      return [];
    }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ ctx, input }) => {
        const user = ctx.user!;
        const canAccess = await dbHelpers.canUserAccessObra(user.id, input.id, user.role);
        
        if (!canAccess) {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Acesso negado a esta obra' });
        }
        
        return await dbHelpers.getObraById(input.id);
      }),

    create: arquitetoProcedure
      .input(z.object({
        nome: z.string().min(1),
        descricao: z.string().optional(),
        endereco: z.string().optional(),
        imagemCapa: z.string().optional(),
        dataInicio: z.date().optional(),
        dataPrevisaoTermino: z.date().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await dbHelpers.createObra({
          ...input,
          arquitetoId: ctx.user!.id,
        });
      }),

    update: arquitetoProcedure
      .input(z.object({
        id: z.number(),
        nome: z.string().optional(),
        descricao: z.string().optional(),
        endereco: z.string().optional(),
        imagemCapa: z.string().optional(),
        progresso: z.number().min(0).max(100).optional(),
        status: z.enum(['planejamento', 'em_andamento', 'pausada', 'concluida']).optional(),
        observacoes: z.string().optional(),
        dataInicio: z.date().optional(),
        dataPrevisaoTermino: z.date().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { id, ...data } = input;
        const obra = await dbHelpers.getObraById(id);
        
        if (!obra || obra.arquitetoId !== ctx.user!.id) {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Acesso negado' });
        }
        
        await dbHelpers.updateObra(id, data);
        return { success: true };
      }),

    delete: arquitetoProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const obra = await dbHelpers.getObraById(input.id);
        
        if (!obra || obra.arquitetoId !== ctx.user!.id) {
          throw new TRPCError({ code: 'FORBIDDEN', message: 'Acesso negado' });
        }
        
        await dbHelpers.deleteObra(input.id);
        return { success: true };
      }),

    addCliente: arquitetoProcedure
      .input(z.object({
        obraId: z.number(),
        clienteId: z.number(),
      }))
      .mutation(async ({ input }) => {
        await dbHelpers.addClienteToObra(input);
        return { success: true };
      }),

    getClientes: protectedProcedure
      .input(z.object({ obraId: z.number() }))
      .query(async ({ ctx, input }) => {
        const canAccess = await dbHelpers.canUserAccessObra(ctx.user!.id, input.obraId, ctx.user!.role);
        if (!canAccess) {
          throw new TRPCError({ code: 'FORBIDDEN' });
        }
        
        return await dbHelpers.getClientesByObra(input.obraId);
      }),

    addFornecedor: arquitetoProcedure
      .input(z.object({
        obraId: z.number(),
        fornecedorId: z.number(),
        funcao: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        await dbHelpers.addFornecedorToObra(input);
        return { success: true };
      }),

    getFornecedores: protectedProcedure
      .input(z.object({ obraId: z.number() }))
      .query(async ({ ctx, input }) => {
        const canAccess = await dbHelpers.canUserAccessObra(ctx.user!.id, input.obraId, ctx.user!.role);
        if (!canAccess) {
          throw new TRPCError({ code: 'FORBIDDEN' });
        }
        
        return await dbHelpers.getFornecedoresByObra(input.obraId);
      }),

    updateFornecedorStatus: arquitetoProcedure
      .input(z.object({
        obraId: z.number(),
        fornecedorId: z.number(),
        status: z.enum(['aguardando', 'em_andamento', 'concluido', 'cancelado']),
      }))
      .mutation(async ({ input }) => {
        await dbHelpers.updateObraFornecedorStatus(input.obraId, input.fornecedorId, input.status);
        return { success: true };
      }),
  }),

  fornecedores: router({
    list: publicProcedure.query(async () => {
      return await dbHelpers.getAllFornecedores();
    }),

    search: publicProcedure
      .input(z.object({ term: z.string() }))
      .query(async ({ input }) => {
        return await dbHelpers.searchFornecedores(input.term);
      }),

    getByTipo: publicProcedure
      .input(z.object({ tipo: z.string() }))
      .query(async ({ input }) => {
        return await dbHelpers.getFornecedoresByTipo(input.tipo);
      }),

    create: protectedProcedure
      .input(z.object({
        nomeEmpresa: z.string().min(1),
        tipoServico: z.enum(['vidracaria', 'metalurgica', 'marcenaria', 'moveis', 'persianas', 'piso_vinilico', 'iluminacao', 'outros']),
        endereco: z.string().optional(),
        latitude: z.string().optional(),
        longitude: z.string().optional(),
        telefone: z.string().optional(),
        whatsapp: z.string().optional(),
        descricao: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await dbHelpers.createFornecedor({
          ...input,
          userId: ctx.user!.id,
        });
      }),

    getMy: protectedProcedure.query(async ({ ctx }) => {
      return await dbHelpers.getFornecedorByUserId(ctx.user!.id);
    }),

    delete: arquitetoProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await dbHelpers.deleteFornecedor(input.id);
      }),
  }),

  eventos: router({
    list: arquitetoProcedure
      .input(z.object({
        startDate: z.date().optional(),
        endDate: z.date().optional(),
      }))
      .query(async ({ ctx, input }) => {
        return await dbHelpers.getEventosByArquiteto(ctx.user!.id, input.startDate, input.endDate);
      }),

    create: arquitetoProcedure
      .input(z.object({
        obraId: z.number().optional(),
        titulo: z.string().min(1),
        descricao: z.string().optional(),
        tipo: z.enum(['reuniao', 'visita', 'entrega', 'outros']),
        dataInicio: z.date(),
        dataFim: z.date().optional(),
        localizacao: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await dbHelpers.createEvento({
          ...input,
          arquitetoId: ctx.user!.id,
        });
      }),

    update: arquitetoProcedure
      .input(z.object({
        id: z.number(),
        titulo: z.string().optional(),
        descricao: z.string().optional(),
        tipo: z.enum(['reuniao', 'visita', 'entrega', 'outros']).optional(),
        dataInicio: z.date().optional(),
        dataFim: z.date().optional(),
        localizacao: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await dbHelpers.updateEvento(id, data);
        return { success: true };
      }),

    delete: arquitetoProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await dbHelpers.deleteEvento(input.id);
        return { success: true };
      }),
  }),

  etapas: router({
    list: protectedProcedure
      .input(z.object({ obraId: z.number() }))
      .query(async ({ ctx, input }) => {
        const canAccess = await dbHelpers.canUserAccessObra(ctx.user!.id, input.obraId, ctx.user!.role);
        if (!canAccess) {
          throw new TRPCError({ code: 'FORBIDDEN' });
        }
        
        return await dbHelpers.getEtapasByObra(input.obraId);
      }),

    create: arquitetoProcedure
      .input(z.object({
        obraId: z.number(),
        nome: z.string().min(1),
        descricao: z.string().optional(),
        ordem: z.number(),
      }))
      .mutation(async ({ input }) => {
        return await dbHelpers.createEtapa(input);
      }),

    toggle: arquitetoProcedure
      .input(z.object({
        id: z.number(),
        concluida: z.boolean(),
      }))
      .mutation(async ({ input }) => {
        // Atualizar status da etapa
        await dbHelpers.toggleEtapaConcluida(input.id, input.concluida);
        
        // Recalcular progresso da obra
        const etapa = await dbHelpers.getEtapaById(input.id);
        if (etapa) {
          const todasEtapas = await dbHelpers.getEtapasByObra(etapa.obraId);
          const concluidas = todasEtapas.filter(e => e.concluida || (e.id === input.id && input.concluida)).length;
          const progresso = todasEtapas.length > 0 ? Math.round((concluidas / todasEtapas.length) * 100) : 0;
          
          await dbHelpers.updateObra(etapa.obraId, { progresso });
        }
        
        return { success: true };
      }),
  }),

  arquivos: router({
    list: protectedProcedure
      .input(z.object({ obraId: z.number() }))
      .query(async ({ ctx, input }) => {
        const canAccess = await dbHelpers.canUserAccessObra(ctx.user!.id, input.obraId, ctx.user!.role);
        if (!canAccess) {
          throw new TRPCError({ code: 'FORBIDDEN' });
        }
        
        return await dbHelpers.getArquivosByObra(input.obraId);
      }),

    create: protectedProcedure
      .input(z.object({
        obraId: z.number(),
        nome: z.string(),
        tipo: z.enum(['planta', 'render', 'pdf', 'foto', 'outros']),
        fileKey: z.string(),
        url: z.string(),
        mimeType: z.string().optional(),
        tamanho: z.number().optional(),
        versao: z.number().optional(),
        arquivoPaiId: z.number().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const canAccess = await dbHelpers.canUserAccessObra(ctx.user!.id, input.obraId, ctx.user!.role);
        if (!canAccess) {
          throw new TRPCError({ code: 'FORBIDDEN' });
        }
        
        return await dbHelpers.createArquivo({
          ...input,
          uploadedBy: ctx.user!.id,
        });
      }),
  }),

  mensagens: router({
    list: protectedProcedure
      .input(z.object({ obraId: z.number() }))
      .query(async ({ ctx, input }) => {
        const canAccess = await dbHelpers.canUserAccessObra(ctx.user!.id, input.obraId, ctx.user!.role);
        if (!canAccess) {
          throw new TRPCError({ code: 'FORBIDDEN' });
        }
        
        return await dbHelpers.getMensagensByObra(input.obraId);
      }),

    send: protectedProcedure
      .input(z.object({
        obraId: z.number(),
        conteudo: z.string().min(1),
        tipo: z.enum(['texto', 'arquivo', 'sistema']).optional(),
        arquivoUrl: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const canAccess = await dbHelpers.canUserAccessObra(ctx.user!.id, input.obraId, ctx.user!.role);
        if (!canAccess) {
          throw new TRPCError({ code: 'FORBIDDEN' });
        }
        
        return await dbHelpers.createMensagem({
          ...input,
          userId: ctx.user!.id,
          tipo: input.tipo || 'texto',
        });
      }),
  }),

  notificacoes: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return await dbHelpers.getNotificacoesByUser(ctx.user!.id);
    }),

    unreadCount: protectedProcedure.query(async ({ ctx }) => {
      return await dbHelpers.getUnreadNotificationsCount(ctx.user!.id);
    }),

    markAsRead: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await dbHelpers.markNotificacaoAsRead(input.id);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
