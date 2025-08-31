import { useState, useEffect, useCallback } from 'react';
import { 
  MauticIntegrationConfig, 
  submitFormToMautic, 
  loadMauticConfig,
  saveMauticConfig 
} from '../api/mauticApi';

interface UseMauticIntegrationProps {
  funnelId: string;
}

interface MauticSubmissionResult {
  success: boolean;
  contactId?: number;
  message: string;
  errors?: string[];
}

export const useMauticIntegration = ({ funnelId }: UseMauticIntegrationProps) => {
  const [config, setConfig] = useState<MauticIntegrationConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Carregar configuração do Mautic
  useEffect(() => {
    const loadConfig = async () => {
      try {
        const mauticConfig = await loadMauticConfig(funnelId);
        setConfig(mauticConfig);
      } catch (error) {
        console.error('Erro ao carregar configuração do Mautic:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadConfig();
  }, [funnelId]);

  // Atualizar configuração
  const updateConfig = useCallback(async (newConfig: MauticIntegrationConfig) => {
    try {
      const success = await saveMauticConfig(funnelId, newConfig);
      if (success) {
        setConfig(newConfig);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Erro ao salvar configuração do Mautic:', error);
      return false;
    }
  }, [funnelId]);

  // Submeter dados do formulário para o Mautic
  const submitToMautic = useCallback(async (
    stepId: string,
    formData: Record<string, any>,
    metadata?: {
      userAgent?: string;
      ipAddress?: string;
      source?: string;
    }
  ): Promise<MauticSubmissionResult> => {
    // Verificar se a integração está habilitada
    if (!config || !config.enabled) {
      return {
        success: false,
        message: 'Integração com Mautic não está habilitada'
      };
    }

    setIsSubmitting(true);

    try {
      const submissionData = {
        stepId,
        funnelId,
        formData,
        metadata: {
          ...metadata,
          timestamp: new Date().toISOString(),
          source: metadata?.source || 'construtor-funil'
        }
      };

      const result = await submitFormToMautic(submissionData);
      
      return result;

    } catch (error) {
      console.error('Erro ao submeter para Mautic:', error);
      return {
        success: false,
        message: 'Erro interno ao processar submissão',
        errors: [error instanceof Error ? error.message : 'Erro desconhecido']
      };
    } finally {
      setIsSubmitting(false);
    }
  }, [config, funnelId]);

  // Verificar se a integração está configurada e habilitada
  const isIntegrationEnabled = useCallback(() => {
    return config?.enabled && 
           config?.baseUrl && 
           config?.username && 
           config?.password;
  }, [config]);

  // Obter status da integração
  const getIntegrationStatus = useCallback(() => {
    if (!config) {
      return {
        status: 'not-configured',
        message: 'Integração não configurada'
      };
    }

    if (!config.enabled) {
      return {
        status: 'disabled',
        message: 'Integração desabilitada'
      };
    }

    if (!config.baseUrl || !config.username || !config.password) {
      return {
        status: 'incomplete',
        message: 'Configuração incompleta'
      };
    }

    return {
      status: 'active',
      message: 'Integração ativa'
    };
  }, [config]);

  return {
    // Estado
    config,
    isLoading,
    isSubmitting,
    
    // Ações
    updateConfig,
    submitToMautic,
    
    // Utilitários
    isIntegrationEnabled,
    getIntegrationStatus
  };
};

