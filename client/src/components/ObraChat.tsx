import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { trpc } from "@/lib/trpc";
import { Send, Loader2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";

interface ObraChatProps {
  obraId: number;
}

export default function ObraChat({ obraId }: ObraChatProps) {
  const { user } = useAuth();
  const [mensagem, setMensagem] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: mensagens, isLoading, refetch } = trpc.mensagens.list.useQuery({ obraId });

  const sendMutation = trpc.mensagens.send.useMutation({
    onSuccess: () => {
      setMensagem("");
      refetch();
      // Scroll to bottom after sending
      setTimeout(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
      }, 100);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  // Auto-scroll to bottom on initial load and when new messages arrive
  useEffect(() => {
    if (scrollRef.current && mensagens) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [mensagens]);

  // Poll for new messages every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 5000);

    return () => clearInterval(interval);
  }, [refetch]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mensagem.trim()) return;

    sendMutation.mutate({
      obraId,
      conteudo: mensagem.trim(),
    });
  };

  const getInitials = (name?: string | null) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "arquiteto":
        return "bg-blue-100 text-blue-800";
      case "fornecedor":
        return "bg-green-100 text-green-800";
      case "cliente":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "arquiteto":
        return "Arquiteto";
      case "fornecedor":
        return "Fornecedor";
      case "cliente":
        return "Cliente";
      default:
        return role;
    }
  };

  return (
    <Card className="flex flex-col h-[600px]">
      <CardHeader>
        <CardTitle>Chat da Obra</CardTitle>
        <CardDescription>Comunicação centralizada com a equipe</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages Area */}
        <ScrollArea className="flex-1 px-4" ref={scrollRef}>
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : mensagens && mensagens.length > 0 ? (
            <div className="space-y-4 py-4">
              {mensagens.map((msg) => {
                const isOwnMessage = msg.userId === user?.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${isOwnMessage ? "flex-row-reverse" : "flex-row"}`}
                  >
                    <Avatar className="h-8 w-8 flex-shrink-0">
                      <AvatarImage src={msg.userAvatar || undefined} />
                      <AvatarFallback>{getInitials(msg.userName)}</AvatarFallback>
                    </Avatar>
                    <div className={`flex flex-col ${isOwnMessage ? "items-end" : "items-start"} max-w-[70%]`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium">{msg.userName || "Usuário"}</span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${getRoleBadgeColor(
                            msg.userRole
                          )}`}
                        >
                          {getRoleLabel(msg.userRole)}
                        </span>
                      </div>
                      <div
                        className={`rounded-lg px-4 py-2 ${
                          isOwnMessage
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-foreground"
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap break-words">{msg.conteudo}</p>
                      </div>
                      <span className="text-xs text-muted-foreground mt-1">
                        {new Date(msg.createdAt).toLocaleString("pt-BR", {
                          day: "2-digit",
                          month: "2-digit",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-center text-muted-foreground">
              <div>
                <Send className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Nenhuma mensagem ainda</p>
                <p className="text-sm mt-1">Seja o primeiro a iniciar a conversa!</p>
              </div>
            </div>
          )}
        </ScrollArea>

        {/* Input Area */}
        <div className="border-t border-border p-4">
          <form onSubmit={handleSend} className="flex gap-2">
            <Input
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Digite sua mensagem..."
              disabled={sendMutation.isPending}
              className="flex-1"
            />
            <Button
              type="submit"
              disabled={!mensagem.trim() || sendMutation.isPending}
              size="icon"
            >
              {sendMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
