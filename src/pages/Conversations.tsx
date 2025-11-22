import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MessageCircle, Send } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import api from '@/lib/api';

export function Conversations() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);

  const { data: conversations, isLoading } = useQuery({
    queryKey: ['conversations'],
    queryFn: async () => {
      const response = await api.get('/v1/conversations');
      return response.data;
    },
  });

  const { data: messages } = useQuery({
    queryKey: ['conversation', selectedConversation],
    queryFn: async () => {
      if (!selectedConversation) return null;
      const response = await api.get(`/v1/conversations/${selectedConversation}`);
      return response.data;
    },
    enabled: !!selectedConversation,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Chat com Cliente</h1>
        <p className="text-muted-foreground">Converse com seus clientes</p>
      </div>

      <div className="grid grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        {/* Lista de conversas */}
        <Card className="col-span-1">
          <CardHeader>
            <h3 className="font-semibold">Conversas</h3>
          </CardHeader>
          <CardContent className="space-y-2">
            {isLoading ? (
              <div className="text-center py-4">Carregando...</div>
            ) : (
              conversations?.data?.map((conv: any) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    selectedConversation === conv.id
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">Conversa #{conv.id}</p>
                      <p className="text-xs opacity-70 truncate">
                        {conv.orderId ? `Pedido: ${conv.orderId}` : 'Geral'}
                      </p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </CardContent>
        </Card>

        {/* Mensagens */}
        <Card className="col-span-2 flex flex-col">
          <CardHeader>
            <h3 className="font-semibold">
              {selectedConversation ? `Conversa #${selectedConversation}` : 'Selecione uma conversa'}
            </h3>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            {selectedConversation ? (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto mb-4">
                  {messages?.data?.messages?.map((msg: any) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'seller' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-lg p-3 ${
                          msg.sender === 'seller'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-accent'
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {new Date(msg.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input placeholder="Digite sua mensagem..." />
                  <Button>
                    <Send className="h-4 w-4" />
                    Enviar
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                Selecione uma conversa para começar
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
