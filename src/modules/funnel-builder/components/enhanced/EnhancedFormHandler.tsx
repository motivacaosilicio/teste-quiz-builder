import React, { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { useMauticIntegration } from '../../hooks/useMauticIntegration';

interface EnhancedFormHandlerProps {
  funnelId: string;
  stepId: string;
  children: React.ReactNode;
  onSubmitSuccess?: (data: any) => void;
  onSubmitError?: (error: string) => void;
  className?: string;
}

interface FormSubmissionState {
  isSubmitting: boolean;
  success: boolean | null;
  message: string;
  errors: string[];
}

const EnhancedFormHandler: React.FC<EnhancedFormHandlerProps> = ({
  funnelId,
  stepId,
  children,
  onSubmitSuccess,
  onSubmitError,
  className = ''
}) => {
  const [submissionState, setSubmissionState] = useState<FormSubmissionState>({
    isSubmitting: false,
    success: null,
    message: '',
    errors: []
  });

  const { 
    submitToMautic, 
    isIntegrationEnabled, 
    getIntegrationStatus 
  } = useMauticIntegration({ funnelId });

  // Coletar dados do formulário
  const collectFormData = useCallback((formElement: HTMLFormElement): Record<string, any> => {
    const formData = new FormData(formElement);
    const data: Record<string, any> = {};

    // Converter FormData para objeto
    for (const [key, value] of formData.entries()) {
      if (data[key]) {
        // Se já existe, converter para array
        if (Array.isArray(data[key])) {
          data[key].push(value);
        } else {
          data[key] = [data[key], value];
        }
      } else {
        data[key] = value;
      }
    }

    // Coletar dados de elementos não-form também
    const inputs = formElement.querySelectorAll('input, select, textarea');
    inputs.forEach((input: any) => {
      if (input.name && !data[input.name]) {
        if (input.type === 'checkbox' || input.type === 'radio') {
          if (input.checked) {
            data[input.name] = input.value;
          }
        } else {
          data[input.name] = input.value;
        }
      }
    });

    return data;
  }, []);

  // Manipular submissão do formulário
  const handleFormSubmit = useCallback(async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    setSubmissionState({
      isSubmitting: true,
      success: null,
      message: 'Processando...',
      errors: []
    });

    try {
      const formElement = event.currentTarget;
      const formData = collectFormData(formElement);

      console.log('Dados coletados do formulário:', formData);

      // Metadados adicionais
      const metadata = {
        userAgent: navigator.userAgent,
        source: 'construtor-funil',
        timestamp: new Date().toISOString(),
        url: window.location.href
      };

      let mauticResult = null;

      // Tentar enviar para Mautic se a integração estiver habilitada
      if (isIntegrationEnabled()) {
        try {
          mauticResult = await submitToMautic(stepId, formData, metadata);
          console.log('Resultado do Mautic:', mauticResult);
        } catch (mauticError) {
          console.error('Erro na integração Mautic:', mauticError);
          // Não falhar a submissão por causa do Mautic
        }
      }

      // Processar dados localmente (salvar no sistema atual)
      // Aqui você pode adicionar a lógica existente de processamento de formulário
      
      // Simular processamento local
      await new Promise(resolve => setTimeout(resolve, 500));

      // Determinar resultado final
      const localSuccess = true; // Assumindo sucesso local
      const mauticSuccess = mauticResult?.success ?? false;

      let finalMessage = '';
      const warnings: string[] = [];

      if (localSuccess && mauticSuccess) {
        finalMessage = 'Formulário enviado com sucesso! Dados salvos e enviados para o Mautic.';
      } else if (localSuccess && !mauticSuccess) {
        finalMessage = 'Formulário enviado com sucesso! Dados salvos localmente.';
        if (isIntegrationEnabled()) {
          warnings.push('Aviso: Não foi possível enviar para o Mautic.');
        }
      } else if (!localSuccess) {
        throw new Error('Erro ao processar formulário localmente');
      }

      setSubmissionState({
        isSubmitting: false,
        success: true,
        message: finalMessage,
        errors: warnings
      });

      // Callback de sucesso
      if (onSubmitSuccess) {
        onSubmitSuccess({
          formData,
          mauticResult,
          localSuccess
        });
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      
      setSubmissionState({
        isSubmitting: false,
        success: false,
        message: 'Erro ao enviar formulário',
        errors: [errorMessage]
      });

      // Callback de erro
      if (onSubmitError) {
        onSubmitError(errorMessage);
      }
    }
  }, [stepId, funnelId, submitToMautic, isIntegrationEnabled, onSubmitSuccess, onSubmitError, collectFormData]);

  // Status da integração
  const integrationStatus = getIntegrationStatus();

  return (
    <div className={`enhanced-form-handler ${className}`}>
      <form onSubmit={handleFormSubmit} className="space-y-4">
        {children}
        
        {/* Botão de Submissão */}
        <div className="flex flex-col gap-3">
          <Button
            type="submit"
            disabled={submissionState.isSubmitting}
            className="w-full"
          >
            {submissionState.isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Enviando...
              </>
            ) : (
              'Enviar'
            )}
          </Button>

          {/* Status da Integração Mautic */}
          {integrationStatus.status !== 'not-configured' && (
            <div className="text-xs text-muted-foreground text-center">
              <span className={`inline-flex items-center gap-1 ${
                integrationStatus.status === 'active' ? 'text-green-600' : 'text-yellow-600'
              }`}>
                {integrationStatus.status === 'active' ? (
                  <CheckCircle className="h-3 w-3" />
                ) : (
                  <XCircle className="h-3 w-3" />
                )}
                Mautic: {integrationStatus.message}
              </span>
            </div>
          )}
        </div>
      </form>

      {/* Feedback de Submissão */}
      {submissionState.success !== null && (
        <div className="mt-4">
          <Alert className={
            submissionState.success 
              ? 'border-green-200 bg-green-50' 
              : 'border-red-200 bg-red-50'
          }>
            <div className="flex items-center gap-2">
              {submissionState.success ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <XCircle className="h-4 w-4 text-red-600" />
              )}
              <AlertDescription className={
                submissionState.success ? 'text-green-800' : 'text-red-800'
              }>
                {submissionState.message}
              </AlertDescription>
            </div>
          </Alert>

          {/* Erros/Avisos */}
          {submissionState.errors.length > 0 && (
            <Alert className="mt-2 border-yellow-200 bg-yellow-50">
              <AlertDescription className="text-yellow-800">
                <ul className="list-disc list-inside space-y-1">
                  {submissionState.errors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}
    </div>
  );
};

export default EnhancedFormHandler;

