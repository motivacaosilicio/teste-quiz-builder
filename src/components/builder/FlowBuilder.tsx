import { useCallback, useState } from 'react';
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
import { Plus, Type, CheckSquare, Image, MousePointer } from 'lucide-react';

interface FlowBuilderProps {
  steps: any[];
  onAddStep: () => void;
}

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
    <div className="bg-white border relative group-hover:border-gray-950 rounded-md w-56">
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
            <div key={index} className="border p-2 rounded text-sm relative">
              <div className="flex gap-1">
                <div className={`w-5 h-5 ${getComponentBgColor(component.type)} text-gray-950 rounded relative flex items-center justify-center`}>
                  {getComponentIcon(component.type)}
                </div>
                <div className="capitalize">{component.name}</div>
              </div>
              
              {/* Adicionar handles para componentes interativos */}
              {(component.type === 'opcoes' || component.type === 'multipla-escolha' || component.type === 'escolha-unica') && component.properties?.options && (
                <div className="mt-2">
                  {component.properties.options.map((option: string, optionIndex: number) => (
                    <div key={optionIndex} className="px-2 py-1 text-xs relative border-t">
                      <div><p>{option}</p></div>
                      <Handle
                        type="source"
                        position={Position.Right}
                        id={`${component.id}-option-${optionIndex}`}
                        style={{
                          right: 0,
                          marginRight: '-0.3rem',
                          padding: '0.25rem',
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
              
              {/* Handle padrão para outros componentes interativos */}
              {(component.type === 'botao' || component.type === 'sim-nao') && (
                <Handle
                  type="source"
                  position={Position.Right}
                  id={component.id}
                  style={{
                    right: 0,
                    marginRight: '-0.3rem',
                    padding: '0.25rem',
                  }}
                />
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

const FlowBuilder = ({ steps, onAddStep }: FlowBuilderProps) => {
  const initialNodes: Node[] = steps.map((step, index) => ({
    id: step.id,
    type: 'stepNode',
    position: { x: index * 300, y: 0 },
    data: { 
      label: step.name,
      components: step.components || []
    },
  }));

  const initialEdges: Edge[] = [];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="h-[600px] w-full border rounded-lg bg-white">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Fluxo do Funil</h3>
          <Button onClick={onAddStep} size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Etapa
          </Button>
        </div>
      </div>
      
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <MiniMap />
        <Background />
      </ReactFlow>
    </div>
  );
};

export default FlowBuilder;