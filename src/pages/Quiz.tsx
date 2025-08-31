import React from 'react';
import { QuizRenderer } from '@/modules/quiz/components/QuizRenderer';
import { FunnelSessionProvider } from '@/modules/funnel-builder/providers/FunnelSessionProvider';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { quizApi } from '@/modules/quiz/api/quizApi';
import { healthQuizTemplate } from '@/modules/quiz/templates/healthQuiz';
import type { Quiz } from '@/modules/quiz/types';

const QuizPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [template, setTemplate] = useState<any>(null);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        setLoading(true);
        
        if (slug === 'health-assessment') {
          // Use the health quiz template
          setTemplate(healthQuizTemplate);
        } else if (slug) {
          // Try to load quiz from database
          const quizData = await quizApi.getQuizBySlug(slug);
          if (!quizData) {
            throw new Error('Quiz não encontrado');
          }
          
          setQuiz(quizData);
          
          // Create a template-like structure for the QuizRenderer
          setTemplate({
            id: quizData.id,
            name: quizData.title,
            description: quizData.description,
            category: 'custom',
            steps: [], // Will be populated from quiz template later
            settings: { 
              showProgress: true,
              redirectUrl: quizData.final_url,
              webhookUrl: quizData.webhook_url
            }
          });
        } else {
          throw new Error('No quiz specified');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load quiz');
      } finally {
        setLoading(false);
      }
    };

    loadQuiz();
  }, [slug]);

  const handleStepComplete = (stepId: string, answers: Record<string, any>) => {
    console.log('Step completed:', stepId, answers);
    // Here you would typically save the answers to the database
  };

  const handleQuizComplete = (allAnswers: Record<string, any>) => {
    console.log('Quiz completed:', allAnswers);
    // Here you would process the final results
    // Show results page, send to webhook, etc.
    
    // Redirect to final URL if specified
    if (quiz?.final_url) {
      window.location.href = quiz.final_url;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Carregando quiz...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive mb-4">Erro</h1>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  if (!template) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Quiz não encontrado</h1>
          <p className="text-muted-foreground">O quiz solicitado não existe ou não está mais disponível.</p>
        </div>
      </div>
    );
  }

  return (
    <FunnelSessionProvider>
      <QuizRenderer
        template={template}
        onStepComplete={handleStepComplete}
        onQuizComplete={handleQuizComplete}
      />
    </FunnelSessionProvider>
  );
};

export default QuizPage;