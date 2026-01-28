import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, FileText, MapPin, Phone, Mail } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

export default function FornecedorPortal() {
  const [mensagem, setMensagem] = useState("");

  const minhasObras = [
    {
      id: 1,
      nome: "Reforma Residencial",
      endereco: "Rua das Flores, 123 - São Paulo, SP",
      funcao: "Vidros e Esquadrias",
      status: "ativo",
      progresso: 45,
    },
    {
      id: 2,
      nome: "Edifício Comercial",
      endereco: "Av. Paulista, 1000 - São Paulo, SP",
      funcao: "Vidros e Esquadrias",
      status: "ativo",
      progresso: 60,
    },
  ];

  const solicitacoes = [
    {
      id: 1,
      obra: "Reforma Residencial",
      titulo: "Orçamento para vidraçaria",
      data: "2024-01-23",
      status: "pendente",
    },
    {
      id: 2,
      obra: "Edifício Comercial",
      titulo: "Entrega de vidros temperados",
      data: "2024-01-22",
      status: "concluido",
    },
  ];

  const mensagens = [
    { id: 1, usuario: "Arquiteto", conteudo: "Olá! Preciso de um orçamento urgente", data: "Hoje 09:30" },
    { id: 2, usuario: "Você", conteudo: "Claro! Vou preparar o orçamento", data: "Hoje 10:15" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-900">Painel do Fornecedor</h1>
          <p className="text-gray-600">Gerencie suas obras e solicitações</p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="obras" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-100 rounded-xl p-1">
            <TabsTrigger value="obras" className="rounded-lg">Minhas Obras</TabsTrigger>
            <TabsTrigger value="solicitacoes" className="rounded-lg">Solicitações</TabsTrigger>
            <TabsTrigger value="chat" className="rounded-lg">Chat</TabsTrigger>
          </TabsList>

          {/* Minhas Obras */}
          <TabsContent value="obras" className="space-y-4">
            <div className="grid gap-4">
              {minhasObras.map((obra) => (
                <Card key={obra.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900">{obra.nome}</h3>
                      <p className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                        <MapPin className="w-4 h-4" />
                        {obra.endereco}
                      </p>
                    </div>
                    <span className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                      {obra.status}
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-700">Progresso da obra</span>
                      <span className="font-semibold text-gray-900">{obra.progresso}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-black transition-all"
                        style={{ width: `${obra.progresso}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="mb-4 p-3 bg-gray-50 rounded-xl">
                    <p className="text-sm font-medium text-gray-900">Sua função: {obra.funcao}</p>
                  </div>

                  <Button className="w-full px-4 py-2 rounded-xl font-medium bg-[#FFF5E3] text-black hover:bg-[#FFE8C8] transition-all duration-200 text-sm">
                    Ver Detalhes
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Solicitações */}
          <TabsContent value="solicitacoes" className="space-y-4">
            <Card className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold mb-4 text-gray-900">Solicitações do Arquiteto</h3>
              <div className="space-y-3">
                {solicitacoes.map((solicitacao) => (
                  <div key={solicitacao.id} className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-sm text-gray-900">{solicitacao.titulo}</p>
                        <p className="text-xs text-gray-600 mt-1">{solicitacao.obra}</p>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium ${
                          solicitacao.status === "pendente"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {solicitacao.status === "pendente" ? "Pendente" : "Concluído"}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">{solicitacao.data}</p>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Chat */}
          <TabsContent value="chat" className="space-y-4">
            <Card className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold mb-4 text-gray-900">Comunicação com Arquiteto</h3>
              <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
                {mensagens.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3 rounded-xl ${
                      msg.usuario === "Você"
                        ? "bg-[#FFF5E3] ml-8"
                        : "bg-gray-50 mr-8"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-sm text-gray-900">{msg.usuario}</span>
                      <span className="text-xs text-gray-600">{msg.data}</span>
                    </div>
                    <p className="text-sm text-gray-700">{msg.conteudo}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 mt-4">
                <Input
                  type="text"
                  placeholder="Digite sua mensagem..."
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200"
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                />
                <Button className="px-6 py-3 rounded-xl font-medium bg-black text-white hover:bg-gray-900 transition-all duration-200">
                  Enviar
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
