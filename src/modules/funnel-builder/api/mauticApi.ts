import { mauticService, MauticContact } from '@/services/mauticService';

// Interface para dados de submissão de formulário
interface FormSubmissionData {
  stepId: string;
  funnelId: string;
  formData: Record<string, any>;
  metadata?: {
    userAgent?: string;
    ipAddress?: string;
    timestamp?: string;
    source?: string;
  };
}

// Interface para resposta da API
interface MauticSubmissionResponse {
  success: boolean;
  contactId?: number;
  message: string;
  errors?: string[];
}

/**
 * Submeter dados de formulário para o Mautic
 */
export const submitFormToMautic = async (
  submissionData: FormSubmissionData
): Promise<MauticSubmissionResponse> => {
  try {
    console.log('Submetendo dados para Mautic:', submissionData);

    // Mapear dados do formulário para formato do Mautic
    const contactData = mauticService.mapFormDataToContact(submissionData.formData);

    // Adicionar metadados se disponíveis
    if (submissionData.metadata) {
      if (submissionData.metadata.source) {
        contactData.source = submissionData.metadata.source;
      }
      if (submissionData.metadata.ipAddress) {
        contactData.ipAddress = submissionData.metadata.ipAddress;
      }
    }

    // Adicionar tags para identificar origem
    contactData.tags = [
      `funil:${submissionData.funnelId}`,
      `etapa:${submissionData.stepId}`,
      'origem:construtor-funil'
    ];

    // Criar ou atualizar contato no Mautic
    const result = await mauticService.upsertContact(contactData);

    return {
      success: true,
      contactId: result.id,
      message: 'Contato criado/atualizado com sucesso no Mautic'
    };

  } catch (error) {
    console.error('Erro ao submeter formulário para Mautic:', error);
    
    return {
      success: false,
      message: 'Erro ao processar dados no Mautic',
      errors: [error instanceof Error ? error.message : 'Erro desconhecido']
    };
  }
};

/**
 * Testar conexão com o Mautic
 */
export const testMauticConnection = async (): Promise<boolean> => {
  try {
    return await mauticService.testConnection();
  } catch (error) {
    console.error('Erro ao testar conexão com Mautic:', error);
    return false;
  }
};

/**
 * Buscar contato no Mautic por email
 */
export const findContactByEmail = async (email: string): Promise<MauticContact | null> => {
  try {
    return await mauticService.getContactByEmail(email);
  } catch (error) {
    console.error('Erro ao buscar contato por email:', error);
    return null;
  }
};

/**
 * Configurar integração com Mautic para um funil específico
 */
export interface MauticIntegrationConfig {
  enabled: boolean;
  baseUrl: string;
  username: string;
  password: string;
  fieldMapping?: Record<string, string>;
  tags?: string[];
  campaignId?: number;
}

/**
 * Salvar configuração de integração do Mautic
 */
export const saveMauticConfig = async (
  funnelId: string, 
  config: MauticIntegrationConfig
): Promise<boolean> => {
  try {
    // Salvar no localStorage por enquanto (futuramente no backend)
    const configKey = `mautic_config_${funnelId}`;
    localStorage.setItem(configKey, JSON.stringify(config));
    
    console.log('Configuração do Mautic salva:', config);
    return true;
  } catch (error) {
    console.error('Erro ao salvar configuração do Mautic:', error);
    return false;
  }
};

/**
 * Carregar configuração de integração do Mautic
 */
export const loadMauticConfig = async (
  funnelId: string
): Promise<MauticIntegrationConfig | null> => {
  try {
    const configKey = `mautic_config_${funnelId}`;
    const configStr = localStorage.getItem(configKey);
    
    if (configStr) {
      return JSON.parse(configStr);
    }
    
    return null;
  } catch (error) {
    console.error('Erro ao carregar configuração do Mautic:', error);
    return null;
  }
};

/**
 * Validar configuração do Mautic
 */
export const validateMauticConfig = async (
  config: MauticIntegrationConfig
): Promise<{ valid: boolean; errors: string[] }> => {
  const errors: string[] = [];

  // Validações básicas
  if (!config.baseUrl) {
    errors.push('URL base do Mautic é obrigatória');
  }

  if (!config.username) {
    errors.push('Nome de usuário é obrigatório');
  }

  if (!config.password) {
    errors.push('Senha é obrigatória');
  }

  // Testar conexão se as credenciais estão presentes
  if (config.baseUrl && config.username && config.password) {
    try {
      // Criar instância temporária para teste
      const { MauticService } = await import('@/services/mauticService');
      const testService = new MauticService({
        baseUrl: config.baseUrl,
        username: config.username,
        password: config.password
      });

      const connectionTest = await testService.testConnection();
      if (!connectionTest) {
        errors.push('Não foi possível conectar ao Mautic com as credenciais fornecidas');
      }
    } catch (error) {
      errors.push('Erro ao testar conexão com o Mautic');
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
};

