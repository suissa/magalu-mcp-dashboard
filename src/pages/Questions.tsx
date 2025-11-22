import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MessageSquare, Send } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import api from '@/lib/api';

export function Questions() {
  const [statusFilter, setStatusFilter] = useState('unanswered');

  const { data, isLoading } = useQuery({
    queryKey: ['questions', statusFilter],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (statusFilter) params.append('status', statusFilter);
      const response = await api.get(`/v1/questions?${params}`);
      return response.data;
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Perguntas & Respostas</h1>
          <p className="text-muted-foreground">Responda perguntas dos clientes</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <select
              className="rounded-md border px-3 py-2"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">Todas</option>
              <option value="unanswered">Não respondidas</option>
              <option value="answered">Respondidas</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Carregando...</div>
          ) : (
            <div className="space-y-4">
              {data?.data?.map((question: any) => (
                <div key={question.id} className="rounded-lg border p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <MessageSquare className="h-5 w-5 text-muted-foreground mt-1" />
                    <div className="flex-1">
                      <p className="font-medium">{question.text}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        SKU: {question.skuId} • {new Date(question.createdAt).toLocaleDateString()}
                      </p>
                      {question.answer && (
                        <div className="mt-3 rounded-md bg-accent p-3">
                          <p className="text-sm font-medium text-accent-foreground">Sua resposta:</p>
                          <p className="text-sm mt-1">{question.answer}</p>
                        </div>
                      )}
                      {!question.answer && (
                        <div className="mt-3 flex gap-2">
                          <Input placeholder="Digite sua resposta..." />
                          <Button size="sm">
                            <Send className="h-4 w-4" />
                            Enviar
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
