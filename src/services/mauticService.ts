import axios, { AxiosResponse } from 'axios';

// Configuração do Mautic
interface MauticConfig {
  baseUrl: string;
  username: string;
  password: string;
  // Para OAuth2 (futuro)
  clientId?: string;
  clientSecret?: string;
  accessToken?: string;
}

// Interface para dados de contato
interface MauticContact {
  id?: number;
  firstname?: string;
  lastname?: string;
  email?: string;
  phone?: string;
  company?: string;
  position?: string;
  website?: string;
  // Campos customizados podem ser adicionados aqui
  [key: string]: any;
}

// Interface para resposta da API do Mautic
interface MauticApiResponse {
  contact?: MauticContact;
  contacts?: MauticContact[];
  errors?: Array<{
    code: number;
    message: string;
    details?: any;
  }>;
}

class MauticService {
  private config: MauticConfig;
  private axiosInstance;

  constructor(config: MauticConfig) {
    this.config = config;
    
    // Criar instância do axios com configuração base
    this.axiosInstance = axios.create({
      baseURL: `${config.baseUrl}/api`,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    // Configurar autenticação básica (temporário)
    if (config.username && config.password) {
      this.axiosInstance.defaults.auth = {
        username: config.username,
        password: config.password
      };
    }

    // Interceptor para logs de requisições
    this.axiosInstance.interceptors.request.use(
      (config) => {
        console.log(`[Mautic API] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('[Mautic API] Request error:', error);
        return Promise.reject(error);
      }
    );

    // Interceptor para logs de respostas
    this.axiosInstance.interceptors.response.use(
      (response) => {
        console.log(`[Mautic API] Response ${response.status}:`, response.data);
        return response;
      },
      (error) => {
        console.error('[Mautic API] Response error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Criar um novo contato no Mautic
   */
  async createContact(contactData: MauticContact): Promise<MauticContact> {
    try {
      const response: AxiosResponse<MauticApiResponse> = await this.axiosInstance.post(
        '/contacts/new',
        contactData
      );

      if (response.data.errors && response.data.errors.length > 0) {
        throw new Error(`Mautic API Error: ${response.data.errors[0].message}`);
      }

      return response.data.contact || contactData;
    } catch (error) {
      console.error('Erro ao criar contato no Mautic:', error);
      throw error;
    }
  }

  /**
   * Atualizar um contato existente no Mautic
   */
  async updateContact(contactId: number, contactData: MauticContact): Promise<MauticContact> {
    try {
      const response: AxiosResponse<MauticApiResponse> = await this.axiosInstance.put(
        `/contacts/${contactId}/edit`,
        contactData
      );

      if (response.data.errors && response.data.errors.length > 0) {
        throw new Error(`Mautic API Error: ${response.data.errors[0].message}`);
      }

      return response.data.contact || contactData;
    } catch (error) {
      console.error('Erro ao atualizar contato no Mautic:', error);
      throw error;
    }
  }

  /**
   * Buscar contato por email
   */
  async getContactByEmail(email: string): Promise<MauticContact | null> {
    try {
      const response: AxiosResponse<MauticApiResponse> = await this.axiosInstance.get(
        `/contacts?search=email:${encodeURIComponent(email)}`
      );

      if (response.data.contacts && Object.keys(response.data.contacts).length > 0) {
        // Retorna o primeiro contato encontrado
        const contactId = Object.keys(response.data.contacts)[0];
        return response.data.contacts[contactId];
      }

      return null;
    } catch (error) {
      console.error('Erro ao buscar contato por email:', error);
      return null;
    }
  }

  /**
   * Criar ou atualizar contato (upsert)
   */
  async upsertContact(contactData: MauticContact): Promise<MauticContact> {
    try {
      // Se não tem email, criar diretamente
      if (!contactData.email) {
        return await this.createContact(contactData);
      }

      // Buscar contato existente por email
      const existingContact = await this.getContactByEmail(contactData.email);

      if (existingContact && existingContact.id) {
        // Atualizar contato existente
        return await this.updateContact(existingContact.id, {
          ...existingContact,
          ...contactData
        });
      } else {
        // Criar novo contato
        return await this.createContact(contactData);
      }
    } catch (error) {
      console.error('Erro no upsert de contato:', error);
      throw error;
    }
  }

  /**
   * Mapear dados do formulário para formato do Mautic
   */
  mapFormDataToContact(formData: Record<string, any>): MauticContact {
    const contact: MauticContact = {};

    // Mapeamento básico de campos comuns
    const fieldMapping: Record<string, string> = {
      'nome': 'firstname',
      'firstName': 'firstname',
      'primeiro_nome': 'firstname',
      'sobrenome': 'lastname',
      'lastName': 'lastname',
      'ultimo_nome': 'lastname',
      'email': 'email',
      'telefone': 'phone',
      'phone': 'phone',
      'celular': 'phone',
      'empresa': 'company',
      'company': 'company',
      'cargo': 'position',
      'position': 'position',
      'website': 'website',
      'site': 'website'
    };

    // Aplicar mapeamento
    Object.keys(formData).forEach(key => {
      const mauticField = fieldMapping[key.toLowerCase()] || key;
      if (formData[key] !== undefined && formData[key] !== null && formData[key] !== '') {
        contact[mauticField] = formData[key];
      }
    });

    return contact;
  }

  /**
   * Testar conexão com a API do Mautic
   */
  async testConnection(): Promise<boolean> {
    try {
      const response = await this.axiosInstance.get('/contacts?limit=1');
      return response.status === 200;
    } catch (error) {
      console.error('Erro ao testar conexão com Mautic:', error);
      return false;
    }
  }
}

// Configuração padrão (pode ser sobrescrita via variáveis de ambiente)
const defaultConfig: MauticConfig = {
  baseUrl: process.env.REACT_APP_MAUTIC_BASE_URL || 'http://localhost:8080/mautic',
  username: process.env.REACT_APP_MAUTIC_USERNAME || 'admin',
  password: process.env.REACT_APP_MAUTIC_PASSWORD || 'admin'
};

// Instância singleton do serviço
export const mauticService = new MauticService(defaultConfig);

// Exportar tipos e classe para uso externo
export { MauticService, MauticContact, MauticConfig, MauticApiResponse };

