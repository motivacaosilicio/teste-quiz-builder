"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { Save, Eye, Share } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BuilderHeaderProps {
  onSave: () => Promise<void>;
  onPreview: () => void;
  onPublish: () => Promise<void>;
  isDirty?: boolean;
}

const BuilderHeader: React.FC<BuilderHeaderProps> = ({
  onSave,
  onPreview,
  onPublish,
  isDirty = false
}) => {
  const { toast } = useToast();

  const handleSave = async () => {
    try {
      await onSave();
      toast({
        title: "Sucesso",
        description: "Funil salvo com sucesso!",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao salvar funil. Tente novamente.",
        variant: "destructive",
      });
    }
  };

  const handlePublish = async () => {
    try {
      await onPublish();
      toast({
        title: "Sucesso", 
        description: "Funil publicado com sucesso!",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao publicar funil. Tente novamente.",
        variant: "destructive",
      });
    }
  };

  return (
    <header className="bg-background border-b border-border px-6 py-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Construtor de Funis</h1>
          {isDirty && (
            <p className="text-sm text-muted-foreground">Alterações não salvas</p>
          )}
        </div>

        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={onPreview}
            className="flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            Visualizar
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleSave}
            className="flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Salvar
          </Button>
          
          <Button
            size="sm"
            onClick={handlePublish}
            className="flex items-center gap-2"
          >
            <Share className="w-4 h-4" />
            Publicar
          </Button>
        </div>
      </div>
    </header>
  );
};

export default BuilderHeader;