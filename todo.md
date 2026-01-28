# PontoArq - TODO List

## Fase 1: Arquitetura do Banco de Dados
- [x] Definir schema de usuários (Arquiteto, Fornecedor, Cliente)
- [x] Criar tabelas de obras, clientes, fornecedores
- [x] Definir tabelas de geolocalização e mapa
- [x] Criar tabelas de chat e mensagens
- [x] Definir tabelas de arquivos e uploads
- [x] Criar tabelas de notificações
- [x] Implementar relacionamentos entre tabelas

## Fase 2: Autenticação e Controle de Acesso
- [x] Estender schema de usuários com tipos de usuário
- [x] Implementar procedures de autenticação por tipo
- [x] Criar middlewares de autorização
- [ ] Testar controle de acesso por role

## Fase 3: Painel do Arquiteto
- [x] Criar layout DashboardLayout customizado
- [x] Implementar header com busca, notificações, perfil
- [ ] Integrar Google Maps com pins de fornecedores
- [ ] Implementar filtros de fornecedores (tipo, distância)
- [x] Criar agenda semanal/mensal
- [x] Desenvolver cards visuais de obras
- [x] Aplicar estética iOS 17 e cor #FFF5E3

## Fase 4: Gestão de Obras
- [x] Criar página de detalhes da obra
- [x] Implementar progresso percentual da obra
- [x] Criar sistema de etapas (concluídas/pendentes)
- [ ] Implementar upload de arquivos (plantas, renders, PDFs)
- [ ] Criar histórico de versões
- [x] Implementar observações gerais
- [x] Listar fornecedores vinculados com função e status

## Fase 5: Chat em Tempo Real
- [ ] Integrar WebSocket ou Socket.io para chat
- [x] Criar interface de chat por obra
- [x] Implementar participantes (arquiteto, cliente, fornecedores)
- [ ] Testar comunicação centralizada
- [ ] Adicionar notificações de novas mensagens

## Fase 6: Portal do Cliente
- [x] Criar página de acesso do cliente
- [x] Implementar visualização de andamento (%)
- [x] Mostrar observações da obra
- [x] Exibir imagens do projeto
- [x] Implementar chat da obra
- [ ] Restringir acesso a outras obras

## Fase 7: Portal do Fornecedor
- [x] Criar página de acesso do fornecedor
- [x] Listar obras em que está envolvido
- [x] Implementar visualização de arquivos
- [x] Implementar chat da obra
- [x] Mostrar solicitações do arquiteto
- [ ] Restringir acesso a outras obras

## Fase 8: Sistema de Notificações
- [x] Criar tabela de notificações
- [ ] Implementar notificações de atualizações de obras
- [ ] Notificações de mensagens no chat
- [ ] Notificações de entregas/status
- [ ] Integrar com UI de notificações

## Fase 9: Testes e Validação
- [ ] Testar autenticação de todos os tipos de usuário
- [ ] Validar fluxos de obras
- [ ] Testar chat em tempo real
- [ ] Validar restrições de acesso
- [ ] Testar responsividade mobile
- [ ] Validar performance do mapa

## Fase 10: Entrega
- [ ] Revisar todas as funcionalidades
- [ ] Criar checkpoint final
- [ ] Documentar uso da plataforma
- [ ] Entregar ao usuário

## Bugs Reportados
- [x] Rota "/" retorna 404 - corrigir rota raiz
- [x] Erro ao clicar nas obras (detalhes da obra) - corrigido createObra para retornar obra
- [x] Evento não aparece em lugar nenhum após preenchimento - corrigido createEvento e ENUM
- [x] Adicionar funcionalidade de exclusão de obras - implementado com dialog de confirmação

## Design e Branding
- [x] Integrar logotipo do projeto em todos os headers
- [x] Ajustar paleta de cores: branco e cinza claro como principais, #FFF5E3 apenas para destaques
- [x] Atualizar landing page com novo design
- [x] Atualizar painel do arquiteto com novo design
- [x] Atualizar portais de cliente e fornecedor com novo design

## Bugs Novos
- [x] Erro de hooks do React em ObraDetalhes - "Rendered more hooks than during the previous render" - corrigido movendo useState para o topo

## Bugs Críticos - Fase 3
- [x] Erro de query: mensagens não carrega (join com users) - recriadas tabelas com schema correto
- [x] Erro de query: arquivos não carrega - recriadas tabelas com schema correto
- [x] Erro de query: etapas não carrega - recriadas tabelas com schema correto
- [x] Erro de hooks: chamadas condicionais de useMutation em ObraDetalhes - removido import duplicado de useAuth

## Bugs Críticos - Fase 4
- [x] Agenda: eventos não aparecem após criação em "Novo Evento" - corrigido com timestamps
- [x] Fornecedores: não consegue cadastrar novo fornecedor - implementado criação e exclusão
- [x] Barras de progresso: não estão funcionando - já funcionando em Home.tsx
- [x] Criar guia de deployment detalhado em arquivo de texto - DEPLOYMENT_GUIDE.md criado


## Fase Final - Limpeza e Funcionalidades Finais
- [x] Limpar dados de teste deixando 3 de cada (obras, fornecedores, eventos)
- [x] Adicionar funcionalidade de exclusão de eventos na agenda
- [x] Implementar WebSocket para chat em tempo real
- [x] Integrar mapa com biblioteca gratuita (Leaflet)
- [x] Criar guia de integração com Hostinger + WordPress


## Bugs Críticos - Fase 5
- [x] Google Maps carregado múltiplas vezes em /fornecedores - removido MapaFornecedores.tsx e Map.tsx que usavam Google Maps
