import { useState, useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
  Handle,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Button } from '@/components/ui/button';
import { Plus, Type, CheckSquare, Image, MousePointer, RotateCcw, ArrowLeft, Smartphone, Share2, Eye } from 'lucide-react';
import { useFunnelBuilder } from '@/modules/funnel-builder';
import { useNavigate } from 'react-router-dom';
import React from 'react';

// Componente customizado para os nós das etapas
const StepNode = ({ data }: { data: any }) => {
  const getComponentIcon = (type: string) => {
    switch (type) {
      case 'texto':
        return <Type className="w-3 h-3" />;
      case 'opcoes':
      case 'multipla-escolha':
      case 'escolha-unica':
        return <CheckSquare className="w-3 h-3" />;
      case 'imagem':
        return <Image className="w-3 h-3" />;
      case 'botao':
        return <MousePointer className="w-3 h-3" />;
      default:
        return <div className="w-3 h-3 bg-gray-300 rounded" />;
    }
  };

  const getComponentBgColor = (type: string) => {
    switch (type) {
      case 'texto':
        return 'bg-orange-50 group-hover/item:bg-orange-100';
      case 'opcoes':
      case 'multipla-escolha':
      case 'escolha-unica':
        return 'bg-cyan-50 group-hover/item:bg-cyan-100';
      case 'imagem':
        return 'bg-purple-50 group-hover/item:bg-purple-100';
      case 'botao':
        return 'bg-green-50 group-hover/item:bg-green-100';
      default:
        return 'bg-gray-50 group-hover/item:bg-gray-100';
    }
  };

  return (
    <div className="bg-white ease border relative group-hover:border-gray-950 rounded-md w-56">
      <Handle
        type="target"
        position={Position.Left}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          top: '50%',
          left: '-0.25rem',
          backgroundColor: 'transparent',
          border: 'none',
          borderRadius: 0,
        }}
      />
      
      <div className="relative grid z-10">
        <div className="font-semibold py-2 px-3 text-gray-950 text-sm w-fit">
          {data.label}
        </div>
        
        <div className="px-1 pb-1 grid gap-1">
          {data.components.map((component: any, index: number) => (
            <div key={index}>
              {/* Componentes com opções (Opções, Múltipla Escolha) */}
              {(component.type === 'opcoes' || component.type === 'multipla-escolha' || component.type === 'escolha-unica') && component.properties?.options ? (
                <div className="border rounded grid">
                  <div className="flex items-center p-2 gap-1">
                    <div className={`w-[1.2rem] h-[1.2rem] ${getComponentBgColor(component.type)} text-gray-950 rounded relative flex items-center justify-center`}>
                      {getComponentIcon(component.type)}
                    </div>
                    <div className="capitalize">{component.name || component.type}</div>
                  </div>
                  <div>
                    {component.properties.options.map((option: string, optionIndex: number) => (
                      <div key={optionIndex} className="px-2 py-1 text-xs relative border-t">
                        <div><p>{option}</p></div>
                        <Handle
                          type="source"
                          position={Position.Right}
                          id={`${component.id}-option-${optionIndex}`}
                          className="!right-0 -mr-[.3rem] p-1"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* Componentes simples */
                <div className="border p-2 rounded text-sm relative">
                  <div className="flex gap-1">
                    <div className={`w-[1.2rem] h-[1.2rem] ${getComponentBgColor(component.type)} text-gray-950 rounded relative flex items-center justify-center`}>
                      {getComponentIcon(component.type)}
                    </div>
                    <div className="capitalize">{component.name || component.type}</div>
                  </div>
                  
                  {/* Handle para componentes que permitem avançar */}
                  {(component.type === 'botao' || component.type === 'sim-nao' || component.type === 'video-resposta') && (
                    <Handle
                      type="source"
                      position={Position.Right}
                      id={component.id}
                      className="!right-0 -mr-[.3rem] p-1"
                    />
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const nodeTypes = {
  stepNode: StepNode,
};

const Flow = () => {
  const navigate = useNavigate();
  const { steps, addStep } = useFunnelBuilder();

  const initialNodes: Node[] = steps.map((step, index) => ({
    id: step.id,
    type: 'stepNode',
    position: { x: index * 300, y: 50 },
    data: { 
      label: step.name,
      components: step.components || []
    },
  }));

  const initialEdges: Edge[] = [];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Atualizar nodes quando steps mudam
  React.useEffect(() => {
    const updatedNodes = steps.map((step, index) => ({
      id: step.id,
      type: 'stepNode',
      position: nodes.find(n => n.id === step.id)?.position || { x: index * 300, y: 50 },
      data: { 
        label: step.name,
        components: step.components || []
      },
    }));
    setNodes(updatedNodes);
  }, [steps, setNodes]);

  // Criar conexões automáticas entre etapas com componentes que avançam
  React.useEffect(() => {
    const automaticEdges: Edge[] = [];

    // Mapa de conexões manuais por source:handle para permitir override
    const manualMap = new Set(
      edges
        .filter((e) => !e.id.startsWith('auto-'))
        .map((e) => `${e.source}:${e.sourceHandle || 'default'}`)
    );

    steps.forEach((step, index) => {
      const nextStep = steps[index + 1];
      if (!nextStep) return;

      step.components?.forEach((component) => {
        const type = component.type;
        const canAdvance = ['button', 'radio', 'options', 'checkbox'].includes(type);
        if (!canAdvance) return;

        if ((type === 'options' || type === 'checkbox' || type === 'radio') && Array.isArray(component.properties?.options)) {
          component.properties.options.forEach((_: any, idx: number) => {
            const handleId = `${component.id}-option-${idx}`;
            const key = `${step.id}:${handleId}`;
            if (manualMap.has(key)) return; // já tem ligação manual, não cria automática
            automaticEdges.push({
              id: `auto-${step.id}-${component.id}-opt-${idx}-${nextStep.id}`,
              source: step.id,
              sourceHandle: handleId,
              target: nextStep.id,
              type: 'smoothstep',
              animated: true,
              style: { stroke: '#3b82f6' },
            });
          });
        } else {
          const handleId = component.id;
          const key = `${step.id}:${handleId}`;
          if (manualMap.has(key)) return;
          automaticEdges.push({
            id: `auto-${step.id}-${component.id}-${nextStep.id}`,
            source: step.id,
            sourceHandle: handleId,
            target: nextStep.id,
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#3b82f6' },
          });
        }
      });
    });

    // Manter conexões manuais existentes (que não são automáticas)
    const manualEdges = edges.filter((edge) => !edge.id.startsWith('auto-'));
    setEdges([...automaticEdges, ...manualEdges]);
  }, [steps, edges]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const autoOrganize = () => {
    setNodes((nds) => 
      nds.map((node, index) => ({
        ...node,
        position: { x: index * 300, y: 50 }
      }))
    );
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="h-16 border-b border-border bg-white flex items-center justify-between px-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/builder')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao Construtor
          </Button>
          <h1 className="text-xl font-semibold text-foreground">Fluxo</h1>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Smartphone className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Share2 className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Eye className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => addStep()}>
            <Plus className="w-4 h-4 mr-2" />
            Adicionar etapa
          </Button>
          <Button variant="outline" size="sm" onClick={autoOrganize}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Auto-organizar
          </Button>
        </div>
      </div>

      {/* Flow Canvas */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          className="bg-gray-50"
        >
          <Controls />
          <MiniMap />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
};

export default Flow;