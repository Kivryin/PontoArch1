import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, FileText, CheckCircle2, Circle } from "lucide-react";

export default function ClientePortal() {
  const [mensagem, setMensagem] = useState("");

  const obra = {
    nome: "Reforma Residencial",
    endereco: "Rua das Flores, 123 - São Paulo, SP",
    progresso: 45,
    status: "andamento",
  };

  const etapas = [
    { id: 1, nome: "Fundação", concluida: true },
    { id: 2, nome: "Estrutura", concluida: true },
    { id: 3, nome: "Alvenaria", concluida: false },
    { id: 4, nome: "Acabamento", concluida: false },
  ];

  const imagens = [
    { id: 1, url: "https://via.placeholder.com/300x200", data: "2024-01-20" },
    { id: 2, url: "https://via.placeholder.com/300x200", data: "2024-01-18" },
    { id: 3, url: "https://via.placeholder.com/300x200", data: "2024-01-15" },
  ];

  const mensagens = [
    { id: 1, usuario: "Arquiteto", conteudo: "Obra iniciada conforme planejado", data: "Hoje 09:30" },
    { id: 2, usuario: "Você", conteudo: "Perfeito! Quando será a próxima visita?", data: "Hoje 10:15" },
    { id: 3, usuario: "Arquiteto", conteudo: "Próxima visita será na quinta-feira", data: "Hoje 10:20" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="PontoArq" className="h-8" />
          </div>
          <Button className="px-6 py-2 rounded-xl font-medium bg-black text-white hover:bg-gray-900 transition-all duration-200">
            Sair
          </Button>
        </div>
      </header>

      <div className="container py-8">
        {/* Informações da Obra */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-gray-900">{obra.nome}</h1>
          <p className="text-gray-600 mb-6">{obra.endereco}</p>

          <Card className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-4 text-gray-900">Progresso da Obra</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700">Conclusão</span>
                    <span className="font-semibold text-gray-900">{obra.progresso}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-black transition-all"
                      style={{ width: `${obra.progresso}%` }}
                    ></div>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                    Em andamento
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-4 text-gray-900">Observações</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  A obra está progredindo conforme o cronograma planejado. A próxima etapa será a alvenaria, 
                  que deve iniciar na próxima semana. Não há atrasos até o momento.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="etapas" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-100 rounded-xl p-1">
            <TabsTrigger value="etapas" className="rounded-lg">Etapas</TabsTrigger>
            <TabsTrigger value="imagens" className="rounded-lg">Imagens</TabsTrigger>
            <TabsTrigger value="chat" className="rounded-lg">Chat</TabsTrigger>
          </TabsList>

          {/* Etapas */}
          <TabsContent value="etapas" className="space-y-4">
            <Card className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold mb-4 text-gray-900">Etapas da Obra</h3>
              <div className="space-y-3">
                {etapas.map((etapa) => (
                  <div key={etapa.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    {etapa.concluida ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                    <span className={etapa.concluida ? "line-through text-gray-500" : "text-gray-900"}>
                      {etapa.nome}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Imagens */}
          <TabsContent value="imagens" className="space-y-4">
            <Card className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold mb-4 text-gray-900">Fotos do Progresso</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {imagens.map((imagem) => (
                  <div key={imagem.id} className="rounded-xl overflow-hidden bg-gray-100">
                    <img
                      src={imagem.url}
                      alt="Foto da obra"
                      className="w-full h-40 object-cover hover:scale-105 transition-transform"
                    />
                    <div className="p-2 bg-gray-50 text-xs text-gray-600">{imagem.data}</div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Chat */}
          <TabsContent value="chat" className="space-y-4">
            <Card className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold mb-4 text-gray-900">Comunicação</h3>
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
    </div>
  );
}
