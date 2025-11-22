import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Settings() {
  const [apiKey, setApiKey] = useState(localStorage.getItem('magalu_token') || '');
  const [sellerId, setSellerId] = useState(localStorage.getItem('magalu_seller_id') || '');
  const [environment, setEnvironment] = useState(
    localStorage.getItem('magalu_env') || 'sandbox'
  );

  const handleSave = () => {
    localStorage.setItem('magalu_token', apiKey);
    localStorage.setItem('magalu_seller_id', sellerId);
    localStorage.setItem('magalu_env', environment);
    alert('Configurações salvas com sucesso!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Configurações</h1>
        <p className="text-muted-foreground">Configure suas credenciais da API Magalu</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Credenciais da API</CardTitle>
          <CardDescription>
            Configure suas credenciais para acessar as APIs do Magalu
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="apiKey">API Key</Label>
            <Input
              id="apiKey"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Sua API Key"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="sellerId">Seller ID</Label>
            <Input
              id="sellerId"
              value={sellerId}
              onChange={(e) => setSellerId(e.target.value)}
              placeholder="Seu Seller ID"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="environment">Ambiente</Label>
            <select
              id="environment"
              className="w-full rounded-md border px-3 py-2"
              value={environment}
              onChange={(e) => setEnvironment(e.target.value)}
            >
              <option value="sandbox">Sandbox (Testes)</option>
              <option value="production">Production (Produção)</option>
            </select>
          </div>

          <Button onClick={handleSave} className="w-full">
            Salvar Configurações
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Informações</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            <strong>Documentação:</strong>{' '}
            <a
              href="https://developers.magalu.com/docs/apis"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              developers.magalu.com
            </a>
          </p>
          <p>
            <strong>Ambiente atual:</strong> {environment === 'sandbox' ? 'Sandbox' : 'Production'}
          </p>
          <p className="text-muted-foreground">
            Configure suas credenciais no portal de desenvolvedores do Magalu
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
