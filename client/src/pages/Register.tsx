import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Building2, Users, User } from "lucide-react";
import { useLocation } from "wouter";

export default function Register() {
  const [, navigate] = useLocation();
  const [userType, setUserType] = useState<"arquiteto" | "fornecedor" | "cliente" | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implementar lógica de registro
    console.log("Registrando:", { userType, ...formData });
  };

  if (!userType) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <img src="/logo.png" alt="PontoArq" className="h-12 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-2 text-gray-900">Escolha seu Perfil</h1>
            <p className="text-gray-600">Selecione como você deseja usar o PontoArq</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                type: "arquiteto" as const,
                icon: Building2,
                title: "Arquiteto",
                desc: "Gerencie suas obras, clientes e fornecedores",
                color: "bg-black text-white",
              },
              {
                type: "fornecedor" as const,
                icon: Users,
                title: "Fornecedor",
                desc: "Receba solicitações e gerencie seus projetos",
                color: "bg-[#FFF5E3] text-black",
              },
              {
                type: "cliente" as const,
                icon: User,
                title: "Cliente",
                desc: "Acompanhe o progresso de sua obra",
                color: "bg-gray-100 text-black",
              },
            ].map((option) => (
              <Card
                key={option.type}
                className="bg-white rounded-2xl p-6 cursor-pointer hover:shadow-md transition-all shadow-sm border border-gray-100"
                onClick={() => setUserType(option.type)}
              >
                <div className={`w-12 h-12 rounded-xl ${option.color} flex items-center justify-center mb-4`}>
                  <option.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold mb-2 text-gray-900">{option.title}</h3>
                <p className="text-sm text-gray-600">{option.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <Card className="bg-white rounded-2xl max-w-md w-full p-8 shadow-sm border border-gray-100">
        <button
          onClick={() => setUserType(null)}
          className="text-sm text-gray-600 hover:text-black mb-6"
        >
          ← Voltar
        </button>

        <h1 className="text-lg font-semibold mb-6 text-gray-900">
          {userType === "arquiteto" && "Registre-se como Arquiteto"}
          {userType === "fornecedor" && "Registre-se como Fornecedor"}
          {userType === "cliente" && "Registre-se como Cliente"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block text-gray-900">Nome Completo</label>
            <Input
              type="text"
              placeholder="Seu nome"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block text-gray-900">Email</label>
            <Input
              type="email"
              placeholder="seu@email.com"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block text-gray-900">Telefone</label>
            <Input
              type="tel"
              placeholder="(11) 99999-9999"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          {userType !== "cliente" && (
            <div>
              <label className="text-sm font-medium mb-1 block text-gray-900">
                {userType === "arquiteto" ? "Nome do Escritório" : "Nome da Empresa"}
              </label>
              <Input
                type="text"
                placeholder="Sua empresa"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                required
              />
            </div>
          )}

          <Button className="w-full px-6 py-3 rounded-xl font-medium bg-black text-white hover:bg-gray-900 transition-all duration-200 active:scale-95 mt-6">
            Registrar
          </Button>
        </form>
      </Card>
    </div>
  );
}
