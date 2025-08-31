import { SaveFunnelRequest, SaveFunnelResponse, PublishFunnelRequest, PublishFunnelResponse, FunnelTemplate } from '../types';

// Mock API functions - replace with actual API calls
export const saveFunnelApi = async (request: SaveFunnelRequest): Promise<SaveFunnelResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  try {
    // Save to localStorage for now (replace with actual API)
    const key = request.isDraft ? 'funnel-draft' : `funnel-${request.funnel.id}`;
    localStorage.setItem(key, JSON.stringify(request.funnel));
    
    return {
      success: true,
      funnelId: request.funnel.id,
      message: request.isDraft ? 'Rascunho salvo com sucesso' : 'Funil salvo com sucesso'
    };
  } catch (error) {
    throw new Error('Erro ao salvar funil');
  }
};

export const getFunnelApi = async (funnelId: string): Promise<FunnelTemplate> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  try {
    const stored = localStorage.getItem(`funnel-${funnelId}`) || localStorage.getItem('funnel-draft');
    if (!stored) {
      throw new Error('Funil não encontrado');
    }
    
    return JSON.parse(stored);
  } catch (error) {
    throw new Error('Erro ao carregar funil');
  }
};

export const publishFunnelApi = async (request: PublishFunnelRequest): Promise<PublishFunnelResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  try {
    // Mark funnel as published in localStorage
    const funnel = await getFunnelApi(request.funnelId);
    const publishedFunnel = { ...funnel, published: true };
    localStorage.setItem(`funnel-${request.funnelId}`, JSON.stringify(publishedFunnel));
    
    // Generate public URL
    const baseUrl = request.domain || window.location.origin;
    const url = `${baseUrl}/f/${request.funnelId}`;
    
    return {
      success: true,
      url,
      message: 'Funil publicado com sucesso! Link copiado para a área de transferência.'
    };
  } catch (error) {
    throw new Error('Erro ao publicar funil');
  }
};

export const deleteFunnelApi = async (funnelId: string): Promise<void> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  try {
    localStorage.removeItem(`funnel-${funnelId}`);
  } catch (error) {
    throw new Error('Erro ao deletar funil');
  }
};

export const duplicateFunnelApi = async (funnelId: string): Promise<FunnelTemplate> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  try {
    const original = await getFunnelApi(funnelId);
    const duplicate: FunnelTemplate = {
      ...original,
      id: `funnel-${Date.now()}`,
      name: `${original.name} (Cópia)`
    };
    
    await saveFunnelApi({ funnel: duplicate, isDraft: false });
    return duplicate;
  } catch (error) {
    throw new Error('Erro ao duplicar funil');
  }
};

export const getAllFunnelsApi = async (): Promise<FunnelTemplate[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  try {
    const funnels: FunnelTemplate[] = [];
    
    // Get all funnels from localStorage (replace with actual API)
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('funnel-') && key !== 'funnel-draft') {
        const stored = localStorage.getItem(key);
        if (stored) {
          funnels.push(JSON.parse(stored));
        }
      }
    }
    
    return funnels;
  } catch (error) {
    throw new Error('Erro ao carregar funis');
  }
};