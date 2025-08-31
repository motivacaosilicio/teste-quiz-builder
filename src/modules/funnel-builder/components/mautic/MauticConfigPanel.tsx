import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle, Settings } from 'lucide-react';
import { 
  MauticIntegrationConfig, 
  saveMauticConfig, 
  loadMauticConfig, 
  validateMauticConfig,
  testMauticConnection 
} from '../../api/mauticApi';

interface MauticConfigPanelProps {
  funnelId: string;
  onConfigChange?: (config: MauticIntegrationConfig) => void;
}

const MauticConfigPanel: React.FC<MauticConfigPanelProps> = ({ 
  funnelId, 
  onConfigChange 
}) => {
  const [config, setConfig] = useState<MauticIntegrationConfig>({
    enabled: false,
    baseUrl: '',
    username: '',
    password: '',
    fieldMapping: {},
    tags: [],
    campaignId: undefined
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  // Carregar configuração existente
  useEffect(() => {
    const loadConfig = async () => {
      setIsLoading(true);
      try {
        const existingConfig = await loadMauticConfig(funnelId);
        if (existingConfig) {
          setConfig(existingConfig);
        }
      } catch (error) {
        console.error('Erro ao carregar configuração:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadConfig();
  }, [funnelId]);

  // Atualizar campo de configuração
  const updateConfig = (field: keyof MauticIntegrationConfig, value: any) => {
    const newConfig = { ...config, [field]: value };
    setConfig(newConfig);
    setTestResult(null); // Limpar resultado do teste anterior
    setErrors([]); // Limpar erros anteriores
    
    if (onConfigChange) {
      onConfigChange(newConfig);
    }
  };

  // Testar conexão com o Mautic
  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    setErrors([]);

    try {
      // Validar configuração primeiro
      const validation = await validateMauticConfig(config);
      
      if (!validation.valid) {
        setErrors(validation.errors);
        setTestResult({
          success: false,
          message: 'Configuração inválida'
        });
        return;
      }

      // Testar conexão
      const connectionSuccess = await testMauticConnection();
      
      setTestResult({
        success: connectionSuccess,
        message: connectionSuccess 
          ? 'Conexão estabelecida com sucesso!' 
          : 'Falha ao conectar com o Mautic'
      });

    } catch (error) {
      setTestResult({
        success: false,
        message: 'Erro ao testar conexão'
      });
      setErrors([error instanceof Error ? error.message : 'Erro desconhecido']);
    } finally {
      setIsTesting(false);
    }
  };

  // Salvar configuração
  const handleSaveConfig = async () => {
    setIsLoading(true);
    setErrors([]);

    try {
      // Validar antes de salvar
      const validation = await validateMauticConfig(config);
      
      if (!validation.valid) {
        setErrors(validation.errors);
        return;
      }

      // Salvar configuração
      const success = await saveMauticConfig(funnelId, config);
      
      if (success) {
        setTestResult({
          success: true,
          message: 'Configuração salva com sucesso!'
        });
      } else {
        setErrors(['Erro ao salvar configuração']);
      }

    } catch (error) {
      setErrors([error instanceof Error ? error.message : 'Erro ao salvar']);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading && !config.baseUrl) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center p-6">
          <Loader2 className="h-6 w-6 animate-spin mr-2" />
          Carregando configuração...
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Integração com Mautic
        </CardTitle>
        <CardDescription>
          Configure a integração com o Mautic para automação de marketing
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Habilitar/Desabilitar Integração */}
        <div className="flex items-center space-x-2">
          <Switch
            id="mautic-enabled"
            checked={config.enabled}
            onCheckedChange={(checked) => updateConfig('enabled', checked)}
          />
          <Label htmlFor="mautic-enabled">
            Habilitar integração com Mautic
          </Label>
        </div>

        {config.enabled && (
          <>
            {/* Configurações de Conexão */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="mautic-url">URL do Mautic</Label>
                <Input
                  id="mautic-url"
                  type="url"
                  placeholder="https://seu-mautic.com"
                  value={config.baseUrl}
                  onChange={(e) => updateConfig('baseUrl', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="mautic-username">Nome de Usuário</Label>
                <Input
                  id="mautic-username"
                  type="text"
                  placeholder="admin"
                  value={config.username}
                  onChange={(e) => updateConfig('username', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="mautic-password">Senha</Label>
                <Input
                  id="mautic-password"
                  type="password"
                  placeholder="••••••••"
                  value={config.password}
                  onChange={(e) => updateConfig('password', e.target.value)}
                />
              </div>
            </div>

            {/* Tags Personalizadas */}
            <div>
              <Label htmlFor="mautic-tags">Tags (separadas por vírgula)</Label>
              <Input
                id="mautic-tags"
                type="text"
                placeholder="lead-quente, funil-vendas"
                value={config.tags?.join(', ') || ''}
                onChange={(e) => updateConfig('tags', 
                  e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
                )}
              />
            </div>

            {/* ID da Campanha */}
            <div>
              <Label htmlFor="mautic-campaign">ID da Campanha (opcional)</Label>
              <Input
                id="mautic-campaign"
                type="number"
                placeholder="123"
                value={config.campaignId || ''}
                onChange={(e) => updateConfig('campaignId', 
                  e.target.value ? parseInt(e.target.value) : undefined
                )}
              />
            </div>

            {/* Botões de Ação */}
            <div className="flex gap-2">
              <Button
                onClick={handleTestConnection}
                disabled={isTesting || !config.baseUrl || !config.username || !config.password}
                variant="outline"
              >
                {isTesting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Testando...
                  </>
                ) : (
                  'Testar Conexão'
                )}
              </Button>

              <Button
                onClick={handleSaveConfig}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Salvando...
                  </>
                ) : (
                  'Salvar Configuração'
                )}
              </Button>
            </div>

            {/* Resultado do Teste */}
            {testResult && (
              <Alert className={testResult.success ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
                <div className="flex items-center gap-2">
                  {testResult.success ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-600" />
                  )}
                  <AlertDescription className={testResult.success ? 'text-green-800' : 'text-red-800'}>
                    {testResult.message}
                  </AlertDescription>
                </div>
              </Alert>
            )}

            {/* Erros */}
            {errors.length > 0 && (
              <Alert className="border-red-200 bg-red-50">
                <XCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  <ul className="list-disc list-inside space-y-1">
                    {errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}

            {/* Informações Adicionais */}
            <div className="text-sm text-muted-foreground space-y-2">
              <p><strong>Como funciona:</strong></p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Os dados dos formulários serão enviados automaticamente para o Mautic</li>
                <li>Contatos serão criados ou atualizados baseados no email</li>
                <li>Tags personalizadas ajudam na segmentação</li>
                <li>A campanha pode ser usada para automações específicas</li>
              </ul>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default MauticConfigPanel;

